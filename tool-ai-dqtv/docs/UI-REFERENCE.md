# Script-checking UI reference

Use this project as a visual and interaction reference for future browser-based checking tools. Adapt the workflow to the new task; do not copy its DQTV-specific test logic or data.

## Reference files

- `../dist/browser-pilot.png` shows the compact panel and results view.
- `../dist/dqtv-ai-thu.js`: `dungBang()` contains the panel, styling and controls; `veThe()` renders the Run, Configuration and Results tabs.
- `../dist/tests/pilot.html` and `../dist/tests/browser-pilot.mjs` provide the local simulated browser pilot. See `SCRIPT-VALIDATION.txt` for its requirements and limits.

## Design to carry forward

- Keep the tool in a compact, white floating panel that does not take over the page. Use a subtle border, rounded corners, light shadow, system font and restrained colors.
- Separate the main workflow into Run, Configuration and Results. Make the main action prominent; keep stop, export and other actions close by.
- Show progress, status and the relevant context before and during a run. Disable actions that are unavailable, and make stopping and resuming clear when supported.
- Keep forms readable: labels above dropdowns, checkboxes aligned with their text, short explanations next to options, and related settings grouped together.
- Summarize results first, with clear text labels and color as an aid. Let users inspect details without overwhelming the main view.
- Fit the viewport: scroll the panel body, allow wide tables to scroll independently, wrap long text, and stack fields on narrow screens.
- For an injected browser panel, consider a Shadow DOM to isolate its styling from the host page. Keep minimize and close controls available; support moving the panel when useful.
- Check the interface in a real browser at normal and narrow widths, including long content, empty results, disabled controls, and keyboard access. The existing screenshot is one example, not proof of every state.

## Prompt for next time

> Use `UI-REFERENCE.md`, `dist/browser-pilot.png`, and the panel in `dist/dqtv-ai-thu.js` as the design reference. Build a compact, clear interface for this new checking script, adapting the controls and results to its actual workflow. Check it in a browser at desktop and narrow widths.

Keep these reference files together, or attach them to a future conversation. A new project or conversation will not automatically have access to this folder.
