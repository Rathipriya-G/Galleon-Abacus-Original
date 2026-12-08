# Manual play-test checklist

Use this checklist in a modern desktop or mobile browser after opening `index.html`.

## Start screen
- [ ] The intro loads with no console errors and the animated underwater background is visible.
- [ ] The captain's quick-control guide is visible before starting.
- [ ] **Enter the Wreck** opens Level 1.

## Level 1 — The Calibration Hold
- [ ] Three abacus columns and ledger targets appear: **5 / 5 / 3**.
- [ ] Tapping a bead adds it to the current column; tapping it again removes it.
- [ ] Selecting a column or bead updates the selected-bead readout.
- [ ] The left/right buttons and keyboard arrow keys move an active bead into an adjacent empty position.
- [ ] The column totals, matching target highlights, and progress counter update after each change.
- [ ] Example solution: Column A **2 + 3**, Column B **2 + 3**, Column C **3**.
- [ ] Pressing **Lock the Ledger** with a wrong sum reduces stability; a correct set of sums wins the level.
- [ ] Winning Level 1 reveals the continue button and starts Level 2.

## Level 2 — The Cannon Gauntlet
- [ ] Targets appear as **7 / 5 / 7**.
- [ ] Example solution: Column A **3 + 4**, Column B **2 + 3**, Column C **3 + 4**.
- [ ] The cannon marker moves along the deck track and scheduled shifts reduce stability.
- [ ] Mirror panels rotate their rail presentation by 45 degrees periodically.
- [ ] The mirror switch manually toggles the panel rotation.
- [ ] A wrong ledger lock also reduces stability.
- [ ] Reaching zero stability or zero time ends the attempt.

## Retry, keyboard, and responsive behavior
- [ ] **R**, Restart, and Restart Level reset the current stage, timer, beads, and stability.
- [ ] A failed attempt's retry action restarts the same level rather than advancing.
- [ ] **1**, **2**, **3** select a column; **Enter** attempts to lock the ledger.
- [ ] Sound can be switched on and off.
- [ ] Best successful time is saved locally for each stage.
- [ ] The game controls and columns remain usable at phone and tablet widths.
- [ ] When the browser tab is hidden, the countdown pauses.

This is a manual test checklist; it is not an automated browser-test report.
