# Demo

With [Pi](https://pi.dev) on your PATH, run `./demo/run.sh` from the repository root. The preview uses a temporary Pi profile and sample data. No model request is needed.

Switch to another tab within five seconds. The demo opens a Yes/No dialog and sends a real terminal bell. Look for an indicator on the inactive tab before switching back. Your terminal must support tab notifications. Either choice or `Esc` closes the demo without changing anything.

For the screenshot, open the [Pi UI Timer demo](https://github.com/k03mad/pi-ui-timer/tree/master/demo) in the other tab first.

## Screenshot

Run `./demo/screenshot.sh` with ImageMagick 7 to rebuild `screenshot.png` from `demo/original.png`. The blue outline and dimming are annotations, not part of the terminal UI. If you replace the original, remove private data and metadata first and adjust the pixel coordinates in `region`.
