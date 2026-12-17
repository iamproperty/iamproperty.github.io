const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');

async function openBrowser(profile) {
  const binaries = process.env.CHROME_BIN ? [process.env.CHROME_BIN] : [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    ...['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'].flatMap((key) => {
      const directory = process.env[key];
      return directory ? ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe']
        .map((file) => path.join(directory, file)) : [];
    }),
  ];
  const binary = binaries.find((file) => fs.existsSync(file));
  if (!binary) throw new Error('Install Chrome, Chromium, or Edge, or set CHROME_BIN to its executable.');

  const chrome = spawn(binary, [
    '--headless', '--disable-gpu', '--no-first-run', '--disable-background-networking',
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true, detached: process.platform !== 'win32' });
  const pending = new Map();
  let launchError;
  let stderr = '';
  let socket;
  let id = 0;
  chrome.stderr.on('data', (data) => { stderr = (stderr + data.toString()).slice(-8192); });
  chrome.on('error', (error) => { launchError = error; });
  const closed = new Promise((resolve) => chrome.on('close', resolve));

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const requestId = ++id;
      const timer = setTimeout(() => {
        pending.delete(requestId);
        reject(new Error(`Chrome timed out on ${method}.`));
      }, 15000);
      pending.set(requestId, { resolve, reject, timer });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  }

  async function close() {
    let exited = false;
    if (socket?.readyState === WebSocket.OPEN) {
      // Closing the browser can end the socket before Chrome acknowledges the command.
      socket.send(JSON.stringify({ id: ++id, method: 'Browser.close' }));
      exited = await Promise.race([closed.then(() => true), delay(5000, false, { ref: false })]);
    }
    socket?.close();
    if (!exited && chrome.pid && process.platform !== 'win32') {
      try {
        process.kill(-chrome.pid, 'SIGKILL');
      } catch (error) {
        if (error.code !== 'ESRCH') throw error;
      }
    } else if (!exited) {
      chrome.kill();
    }
    await closed;
    for (const task of pending.values()) clearTimeout(task.timer);
  }

  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    for (let attempt = 0; attempt < 300 && !fs.existsSync(portFile); attempt++) {
      if (launchError) throw launchError;
      if (chrome.exitCode !== null) throw new Error(`Chrome exited with code ${chrome.exitCode}.`);
      if (chrome.signalCode !== null) throw new Error(`Chrome exited with signal ${chrome.signalCode}.`);
      await delay(100);
    }
    if (!fs.existsSync(portFile)) throw new Error('Chrome did not open a debugging port.');
    const [port] = fs.readFileSync(portFile, 'utf8').split(/\r?\n/);
    const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(5000) })).json();
    const page = pages.find(({ type }) => type === 'page');
    if (!page) throw new Error('Chrome did not open a page.');
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', () => reject(new Error('Could not connect to Chrome.')), { once: true });
    });
    socket.addEventListener('message', ({ data }) => {
      const message = JSON.parse(data);
      const task = pending.get(message.id);
      if (!task) return;
      clearTimeout(task.timer);
      pending.delete(message.id);
      if (message.error) task.reject(new Error(message.error.message));
      else task.resolve(message.result);
    });
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }, { name: 'prefers-color-scheme', value: 'light' }],
    });
    return { send, close };
  } catch (error) {
    await close();
    if (stderr.trim()) error.message += `\nChrome stderr:\n${stderr.trim()}`;
    throw error;
  }
}

const blockSelector = 'main .visualtest';

async function openVisualPage(browser, url) {
  const evaluate = async (expression, awaitPromise = false) => {
    const { result, exceptionDetails } = await browser.send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
    return result.value;
  };
  const navigation = await browser.send('Page.navigate', { url });
  if (navigation.errorText) throw new Error(navigation.errorText);
  let ready = false;
  for (let attempt = 0; attempt < 300; attempt++) {
    try {
      ready = await evaluate(`location.href === ${JSON.stringify(url)} && Boolean(document.querySelector('main'))`);
    } catch {
      // Navigation can replace the execution context before the next check.
    }
    if (ready) break;
    await delay(100);
  }
  if (!ready) throw new Error('The docs page did not render.');

  const blocks = await evaluate(`(async () => {
    const blocks = [...document.querySelectorAll(${JSON.stringify(blockSelector)})];
    const elements = blocks.flatMap(block => [block, ...block.querySelectorAll('*')]);
    const types = new Set(elements.map(element => element.localName).filter(name => name.startsWith('iam-')));
    const waitAtMost = (work) => Promise.race([work, new Promise(resolve => setTimeout(resolve, 3000))]);
    await waitAtMost(Promise.all([...types].map(name => customElements.whenDefined(name))));

    const images = elements.flatMap(element => [
      ...(element instanceof HTMLImageElement ? [element] : []),
      ...(element.shadowRoot?.querySelectorAll('img') ?? []),
    ]);
    for (const image of images) image.loading = 'eager';
    await waitAtMost(Promise.allSettled([document.fonts.ready, ...images.map(image => image.decode())]));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return blocks.map((block, index) => {
      const bounds = block.getBoundingClientRect();
      return bounds.width > 0 && bounds.height > 0 && getComputedStyle(block).visibility === 'visible' ? index : null;
    }).filter(index => index !== null);
  })()`, true);

  return {
    blocks,
    async capture(index) {
      const clip = await evaluate(`(() => {
        const block = document.querySelectorAll(${JSON.stringify(blockSelector)})[${index}];
        const rect = block.getBoundingClientRect();
        const left = Math.max(0, Math.floor(rect.left + scrollX));
        const top = Math.max(0, Math.floor(rect.top + scrollY));
        return { x: left, y: top, width: Math.ceil(rect.right + scrollX) - left,
          height: Math.ceil(rect.bottom + scrollY) - top, scale: 1 };
      })()`);
      const { data } = await browser.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
      return Buffer.from(data, 'base64');
    },
  };
}

module.exports = { openBrowser, openVisualPage };
