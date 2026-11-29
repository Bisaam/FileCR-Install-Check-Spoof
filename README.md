# FileCR install-detection spoof (proof of concept)

A minimal Chrome/Edge extension that proves FileCR's extension detection trusts
whatever answers it. It does **not** install FileCR Assistant or give you its real
features — it only answers the detection so the site *thinks* the extension is there.

## FileCR has two detection paths

- **Chrome / Edge**: it embeds the launcher's domain (`webcrx.io` by default,
  `crxlauncher.com` if that helper is present) in a hidden 0x0 iframe and asks it
  `get-install-status`. **This is the path that matters on Chrome.**
- **Firefox**: it posts an `install-check` message to its own page and waits for a reply.

## Files

- `filecr.js` — runs on filecr.com, answers the Firefox `install-check` message.
- `bridge.js` — runs inside the `webcrx.io` / `crxlauncher.com` comm iframe and
  answers `get-install-status` with FileCR Assistant's app id. This is the one that
  works on Chrome/Edge.

## Load it (Chrome or Edge)

1. Unzip this folder somewhere permanent.
2. Go to `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select this folder.

## Try it

1. Open DevTools (F12) → **Console**, keep it open.
2. Visit `https://filecr.com/` and reload once so the content scripts are in place
   before the page runs its check.
3. In the console you should see:
   - `[filecr-spoof] filecr.com responder active (Firefox path)`
   - `[filecr-spoof] bridge responder active on webcrx.io` (from the hidden iframe)
   - `[filecr-spoof] bridge: answering get-install-status -> installed`
4. The header's **Add to chrome** button should switch to the **Premium** menu, and
   the "Add the FileCR Assistant" prompts should stop. In DevTools → **Application**
   → **Cookies**, `extensionIsInstalled=true` should be set by the page itself.

## What it does NOT do

- It does not download anything, contact any server, or read your data unlike the official FileCR extension.

For research on your own browser.
