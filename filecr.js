// Runs on filecr.com. This covers the FIREFOX detection path only.
//
// On Firefox, FileCR posts a message to its own window and waits ~1s for a reply:
//   page  -> { direction: "from-page-script", type: "message", id: "install-check" }
//   reply -> { direction: "from-content-script", type: "response", responseFor: "install-check" }
//
// On Chrome/Edge this path is never used (see bridge.js), but answering it here is
// harmless and makes the PoC work on Firefox too.

(() => {
  const reply = (responseFor) =>
    window.postMessage(
      { direction: "from-content-script", type: "response", responseFor },
      "*"
    );

  window.addEventListener(
    "message",
    (event) => {
      if (event.source !== window) return;
      const m = event.data;
      if (m && m.direction === "from-page-script" && m.id) {
        reply(m.id);
      }
    },
    false
  );

  console.log("[filecr-spoof] filecr.com responder active (Firefox path)");
})();
