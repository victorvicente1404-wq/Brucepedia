// Brucepedia native file-viewer diagnostic
// Bruce 1.17 / CYD
// Put /teste.txt on the SD card, then run this script.
//
// This deliberately does NOT call storage.read().
// It asks Bruce's built-in file viewer to open the file,
// so we can compare native viewing with BJS whole-file reads.

var dialog = require("dialog");

dialog.viewFile("/teste.txt");
