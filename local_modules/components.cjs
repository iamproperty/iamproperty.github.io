const fs = require('fs');
const { exec } = require('node:child_process');

let prevComp;
let compTimeout;

const watchFolder = __dirname.replace('local_modules','\assets\\ts\\components');
console.log(`Watching for file changes on ${watchFolder}`);

fs.watch(watchFolder, { recursive: true }, (event, filename) => {

  let correctfilename = __dirname.replace('local_modules','\assets\\ts\\components\\')+filename;

  if (event === 'change') {
    fs.stat (correctfilename, function (err, stat) {

      if(err) return console.error(err)
      const modTime = stat.mtimeMs
      const size = stat.size

      let component = filename.split('\\')[0];

      if (stat.isFile() && component !== prevComp) {
        
        exec(`rollup --environment COMPONENT:${component} --config rollup-component.config.cjs --sourcemap`);
        console.log(`${filename} changed`);
        console.log(`${component} compiled`);

        prevComp = component;
        clearTimeout(compTimeout);
        compTimeout = setTimeout(function(){
          prevComp = "";
        }, 100);
      }
    })
  }
});

const watchFolderModules = __dirname.replace('local_modules','\assets\\ts\\modules');
console.log(`Watching for file changes on ${watchFolderModules}`);

fs.watch(watchFolderModules, { recursive: true }, (event, filename) => {

  let correctfilename = __dirname.replace('local_modules','\assets\\ts\\modules\\')+filename;

  if (event === 'change') {
    fs.stat (correctfilename, function (err, stat) {

      if(err) return console.error(err)
      const modTime = stat.mtimeMs
      const size = stat.size

      let component = filename.split('.')[0];

      if (stat.isFile() && component !== prevComp) {
        
        exec(`rollup --environment COMPONENT:${component} --config rollup-component.config.cjs --sourcemap`);
        console.log(`${filename} changed`);
        console.log(`${component} compiled`);

        if(component == "table"){

          exec(`rollup --environment COMPONENT:table-basic --config rollup-component.config.cjs --sourcemap`);
          console.log(`table-basic compiled`);

          exec(`rollup --environment COMPONENT:table-advanced --config rollup-component.config.cjs --sourcemap`);
          console.log(`table-advanced compiled`);

          exec(`rollup --environment COMPONENT:table-ajax --config rollup-component.config.cjs --sourcemap`);
          console.log(`table-ajax compiled`);
        }

        if(component == "widgets"){

          exec(`rollup --environment COMPONENT:dashboard --config rollup-component.config.cjs --sourcemap`);
          console.log(`dashboard compiled`);
        }

        prevComp = component;
        clearTimeout(compTimeout);
        compTimeout = setTimeout(function(){
          prevComp = "";
        }, 100);
      }
    })
  }
});

let prevSassComp;
let sassCompTimeout;

const watchSassFolder = __dirname.replace('local_modules','\assets\\sass\\components');
console.log(`Watching for file changes on ${watchSassFolder}`);

fs.watch(watchSassFolder, { recursive: true }, (event, filename) => {

  let correctfilename = __dirname.replace('local_modules','\assets\\sass\\components\\')+filename;

  if (event === 'change') {
    fs.stat (correctfilename, function (err, stat) {

      if(err) return console.error(err)
      const modTime = stat.mtimeMs
      const size = stat.size

      let component = filename.split('.')[0];

      if (stat.isFile() && component !== prevComp) {
        
        exec(`rollup --environment COMPONENT:${component} --config rollup-component.config.cjs --sourcemap`);
        console.log(`${component} compiled`);
        console.log(`${filename} changed`);

        prevComp = component;
        clearTimeout(sassCompTimeout);
        sassCompTimeout = setTimeout(function(){
          prevComp = "";
        }, 100);
      }

    })
  }
});

// #region Applications

let prevAppComp;
let compAppTimeout;

const watchAppFolder = __dirname.replace('local_modules','\assets\\ts\\apps');
console.log(`Watching for file changes on ${watchAppFolder}`);

fs.watch(watchAppFolder, { recursive: true }, (event, filename) => {

  let correctfilename = __dirname.replace('local_modules','\assets\\ts\\apps\\')+filename;

  if (event === 'change') {
    fs.stat (correctfilename, function (err, stat) {

      if(err) return console.error(err)
      const modTime = stat.mtimeMs
      const size = stat.size

      let component = filename.split('.')[0];

      if (stat.isFile() && component !== prevAppComp) {
        
        exec(`rollup --environment COMPONENT:${component} --config rollup-app.config.cjs --sourcemap`);
        console.log(`${filename} changed`);
        console.log(`${component} compiled`);

        prevAppComp = component;
        clearTimeout(compAppTimeout);
        compAppTimeout = setTimeout(function(){
          prevAppComp = "";
        }, 100);
      }
    })
  }
});


let AppSassCompTimeout;

const watchSassAppFolder = __dirname.replace('local_modules','\\assets\\sass\\apps');
console.log(`Watching for file changes on ${watchSassAppFolder}`);

fs.watch(watchSassAppFolder, { recursive: true }, (event, filename) => {

  let correctfilename = __dirname.replace('local_modules','\\assets\\sass\\apps\\')+filename;
  if (event === 'change') {
    fs.stat (correctfilename, function (err, stat) {

      if(err) return console.error(err)
      const modTime = stat.mtimeMs
      const size = stat.size

      let component = filename.split('.')[0];

      if (stat.isFile() && component !== prevSassComp) {
        
        exec(`rollup --environment COMPONENT:${component} --config rollup-app.config.cjs --sourcemap`);
        console.log(`${component} compiled`);
        console.log(`${filename} changed`);

        prevSassComp = component;
        clearTimeout(AppSassCompTimeout);
        AppSassCompTimeout = setTimeout(function(){
          prevSassComp = "";
        }, 100);
      }

    })
  }
});
// #endregion
