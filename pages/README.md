# Pages Router Compatibility

This folder exists for Next.js compatibility with the App Router.
It prevents Next.js from attempting to use `src/pages` as the Pages Router.

The actual page routes are defined in `app/` directory and imported from `src/pages/`.
