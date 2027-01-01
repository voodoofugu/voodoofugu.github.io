# voodoofugu.github.io

Source for [voodoofugu.github.io](https://voodoofugu.github.io/), the entry point for Georg Schilin's libraries and browser extensions.

```bash
npm install
npm run dev
```

## Nexus DevTools

The catalog lists libraries and extensions separately. The Chrome extension
has two direct links, /nexus-devtools/ and /nexus-devtools/privacy.html.
The demo alone imports the development runtimes. The policy text is in
the HTML so it remains readable without JavaScript.

After running the extension release checks, update the local snapshot here.

```sh
npm run sync:devtools -- ../../extensions/nexus-devtools
npm run check
npm run preview
```

The sync script verifies the ZIP checksum and copies the reviewed release
files, notices, agent script, logo and policy. Commit these assets together.
GitHub Pages builds the catalog without sibling repositories or unpublished
npm packages. Replace the primary download with the Chrome Web Store link
when the listing goes live. Keep the unpacked option for local automation.
