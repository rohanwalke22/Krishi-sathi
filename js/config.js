/* Krishi Sathi - settings you may change.

   aiUrl: the address of your Cloudflare Worker (see AI-SETUP.md).
          Leave it as "" and the AI photo check is switched off. The app then uses the 3 guided questions only,
          and everything else works the same. */
(function () {
  "use strict";
  var KS = (window.KS = window.KS || {});
  KS.config = { aiUrl: "https://orange-truth-7efckrishi-sathi-ai.rohanwalke323.workers.dev" };
})();
