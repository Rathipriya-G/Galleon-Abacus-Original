# Galleon Abacus — The Sunken Ledger

An atmospheric, responsive 2D action-puzzle game built with vanilla HTML, CSS, and JavaScript.

## Objective
Slide the rigging beads to make every abacus column equal its ledger target. Seal the ledger before the countdown expires.

## Levels
- **Level 1 — The Calibration Hold:** a guided training deck with three sum columns and a generous countdown.
- **Level 2 — The Cannon Gauntlet:** a high-pressure lower deck. Cannon ballast reduces deck stability and mirror panels rotate during the challenge.


## Example winning combinations
- **Level 1:** Column A = 2 + 3, Column B = 2 + 3, Column C = 3.
- **Level 2:** Column A = 3 + 4, Column B = 2 + 3, Column C = 3 + 4.

You may use other combinations where the bead weights allow the same target. Each column must match at the moment you press **Lock the Ledger**.

## Controls
- Mouse/touch: tap a bead to add it to or remove it from the column. Use the slide buttons to move an active bead along its rail.
- Keyboard: **← / →** slide the selected bead, **1–3** select a column, **Enter** locks the ledger, **R** restarts the level.
- Use the sound button to toggle feedback tones.

## Run locally
Open `index.html` in a modern browser. No build tools or dependencies are required.

## Technology
HTML5, CSS3, JavaScript, and Canvas scenery with DOM-based abacus controls for responsive interactions.

## Records
The best successful completion time for each level is saved locally in the browser on that device.

## Compatibility
Designed for desktop, tablet, and mobile browsers.
