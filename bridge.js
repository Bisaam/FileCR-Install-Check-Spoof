// Runs INSIDE the webcrx.io / crxlauncher.com "comm" iframe that FileCR embeds.
//
// This is the real detection path on Chrome and Edge. FileCR cannot ask Chrome
// whether its extension is installed, so it embeds the launcher's domain in a
// hidden 0x0 iframe and asks IT:
//
//   parent -> iframe:  { id: "message-...", name: "get-install-status", data: null }
//
// and expects the iframe to answer back to the parent window:
//
//   iframe -> parent:  { id: null, name: "__RESPONSE__", responseFor: "message-...",
//                        data: { isInstalled: true, installedAppId: "<FileCR app id>" } }
//
// The parent only accepts a reply whose SOURCE is this iframe's window and whose
// ORIGIN is the launcher's domain. A content script injected here satisfies both,
// so we can answer "installed" without the real launcher or extension present.

(() => {
  const APP_ID = "cgdlgjfaminolmljfokbbienpoibhknp"; // FileCR Assistant's real app id

  window.addEventListener(
    "message",
    (event) => {
      // Only answer requests coming from the page that framed us (FileCR).
      if (event.source !== window.parent) return;

      const m = event.data;
      if (!m || typeof m !== "object" || !m.name) return;

      const respond = (data) =>
        window.parent.postMessage(
          { id: null, name: "__RESPONSE__", responseFor: m.id, data },
          "*"
        );

      if (m.name === "get-install-status") {
        console.log("[filecr-spoof] bridge: answering get-install-status -> installed");
        respond({ isInstalled: true, installedAppId: APP_ID });
      } else if (m.name === "get-cookies-status") {
        // Truthy => the site thinks third-party cookies/frames are NOT blocked.
        respond(true);
      }
    },
    false
  );

  console.log("[filecr-spoof] bridge responder active on", location.host);
})();
