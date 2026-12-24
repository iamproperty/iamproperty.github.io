# Getting started with iamkey design system

- [Documentation site](https://iamproperty.github.io/)
- [Dev environment](https://iamproperty-dev.netlify.app/)
- [Confluence docs](https://iamproperty.atlassian.net/wiki/spaces/FEG/pages/218824717/Design+System)
- [GitHub repo](https://github.com/iamproperty/iamproperty.github.io)
- [NPM Package](https://www.npmjs.com/package/@iamproperty/components)
- [Front-end guild jira board](https://iamproperty.atlassian.net/jira/software/c/projects/FEG/boards/104)
- [Local environment](http://localhost:5173/) - This may change if port is already in use

## Install NPM package

`npm install @iamproperty/components`

## Working on the design system

### NPM commands

**Install** 

`npm install --force`

**Setup local dev environment for the first time**
`npm run dev`

**Run dev environment**
`npm run dev`

### Component snapshots

Run these commands with Node.js 22 or later and Chrome, Chromium, or Edge installed.

```sh
npm run snapshots                            # Changed components against origin/develop, including local edits
npm run snapshots -- --component card        # One component, regardless of branch changes
npm run snapshots -- --url http://localhost:5173 --component card  # Use a running Vite server
npm run snapshots -- --base origin/master    # Compare against another base branch
npm run snapshots -- --list                  # Show the selected components and pages without building
```

The task builds the docs by default, opens each selected page in `#visualtest` mode, and saves a PNG for each visible `.visualtest` block in `assets/ts/components/<component>/visual-snapshots/`. Filenames use the docs route and block number, so repeat runs update the same files. Commit the PNGs with the related component changes. Run reports are saved under `.visual-snapshots/`.

Use `--url` with the address printed by your running Vite server to skip the build, or `--docs-dir dist` to reuse a docs build. Set `CHROME_BIN` to use a specific browser executable.

The pull request workflow uses the same task and publishes the run's PNGs and report as `component-snapshots` under **Artifacts**. Each run discovers routes from `docs/routes.ts` and associates pages with the components named in their Integration tabs. On docs pages without Integration declarations, it looks for components inside `.visualtest` blocks. Pages without visible `.visualtest` blocks and components without a discovered route are listed in the report.
