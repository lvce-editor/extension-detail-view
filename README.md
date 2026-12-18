# Extension Detail View

Webworker for the extension detail view in Lvce Editor.

## Link browser

Set `"extensions.linkBrowser": "simpleBrowser"` in your settings to open extension
sidebar, README, and changelog web links in the integrated Simple Browser preview.
The default is `"external"`, which opens links in your external browser. Changes
apply to the next click. Link protection confirmation remains enabled when configured.

## Bundled dependencies

The published worker inlines third-party npm packages such as pretty-bytes, so dependency scanners cannot see them in `package.json`. `npm run build` writes a CycloneDX SBOM of every bundled package to `dist/bundled-dependencies.cdx.json` in the published package, and the weekly `audit` workflow scans it with [osv-scanner](https://github.com/google/osv-scanner).

## Contributing

```sh
git clone git@github.com:lvce-editor/extension-detail-view.git &&
cd extension-detail-view &&
npm ci &&
npm test
```

Run `npm run dev` to build and watch the local worker and start the development server.
The server links `.tmp/dist` with `--link`, so it uses your local worker without modifying installed packages.

Run `npm run build && npm run e2e:headless` to test the local worker.

The Electron link-browser regression lives in `packages/e2e-electron`. CI extracts
LVCE 0.115.4 into an isolated directory and replaces its extension detail worker
with `.tmp/dist/dist/extensionDetailViewWorkerMain.js` before running the test with isolated XDG configuration, data, state, and cache directories.
This tests the packaged worker because production Electron ignores development
worker-path preferences. The installed application is left untouched.

## Credits

The extension detail view is based on VSCode's extension detail view.
