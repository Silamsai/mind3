// Vercel entrypoint for the backend service.
// `npm run build` bundles src/ into dist/index.js (one self-contained file); this file must exist
// in the repo before the build runs, so it just loads that bundle and exports the Express app.
const bundle = require("./dist/index.js");
module.exports = bundle.default || bundle;
