// Brucepedia file read + paging test for Bruce 1.17 / CYD
// Put /teste.txt in the SD card root, then run this script.
// NEXT or touch: next page. PREV: previous page. ESC: exit.

var display = require("display");
var keyboard = require("keyboard");
var storage = require("storage");
var w = display.width();
var h = display.height();
var white = display.color(248, 248, 248);
var ink = display.color(35, 45, 58);
var blue = display.color(35, 105, 190);
var gray = display.color(215, 220, 226);
var green = display.color(35, 145, 95);
var red = display.color(190, 55, 55);

var content = null;
var errorText = "";
try {
  content = storage.read({ fs: "sd", path: "/teste.txt" });
} catch (e) {
  errorText = String(e);
}
var lines = content === null ? [] : String(content).split("\n");
var pageSize = 6;
var page = 0;
var totalPages = Math.max(1, Math.ceil(lines.length / pageSize));

function drawLine(value, y, color) {
  display.setTextColor(color || ink, white);
  display.setTextSize(1);
  display.drawText(value, 8, y);
}
function drawPage() {
  display.fill(white);
  display.setTextColor(blue, white);
  display.setTextSize(2);
  display.drawText("Brucepedia", 8, 8);
  drawLine("SD file read test", 38);
  display.drawLine(8, 55, w - 8, 55, gray);

  if (content === null) {
    drawLine("Could not read /teste.txt", 76, red);
    drawLine(errorText.substring(0, 34), 96, red);
    drawLine(errorText.substring(34, 68), 112, red);
  } else {
    drawLine("Read OK - chars: " + String(content).length, 64, green);
    for (var i = 0; i < pageSize; i++) {
      var index = page * pageSize + i;
      if (index < lines.length) {
        var s = String(lines[index]);
        if (s.length > 38) s = s.substring(0, 35) + "...";
        drawLine(s, 88 + i * 19);
      }
    }
    drawLine("Page " + (page + 1) + "/" + totalPages, h - 42, blue);
  }
  display.drawLine(8, h - 25, w - 8, h - 25, gray);
  drawLine("Touch/NEXT next PREV back ESC exit", h - 16, blue);
}
drawPage();

while (true) {
  if (keyboard.getEscPress()) break;
  var prev = keyboard.getPrevPress();
  var next = keyboard.getNextPress();
  var select = keyboard.getSelPress();
  var any = keyboard.getAnyPress();
  if (prev) {
    if (page > 0) page--;
    drawPage();
    delay(220);
  } else if (next || select || any) {
    if (page + 1 < totalPages) page++;
    drawPage();
    delay(220);
  }
  delay(25);
}
