// Brucepedia file read smoke test for Bruce 1.17 / CYD
// Put /teste.txt in the SD card root, then run this script.
// Press ESC to return to Bruce.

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

function textLine(value, y, color) {
  display.setTextColor(color || ink, white);
  display.setTextSize(1);
  display.drawText(value, 10, y);
}

display.fill(white);
display.setTextColor(blue, white);
display.setTextSize(2);
display.drawText("Brucepedia", 10, 10);
textLine("SD file read test", 42);
display.drawLine(10, 60, w - 10, 60, gray);

var content = null;
var errorText = "";

try {
  content = storage.read({ fs: "sd", path: "/teste.txt" });
} catch (e) {
  errorText = String(e);
}

if (content !== null) {
  textLine("Arquivo lido com sucesso!", 76, green);
  textLine("Caracteres: " + content.length, 96, ink);

  var y = 122;
  var start = 0;
  while (start < content.length && y < h - 42) {
    var end = start + 34;
    if (end > content.length) end = content.length;
    var chunk = content.substring(start, end);
    textLine(chunk, y, ink);
    start = end;
    y += 16;
  }
} else {
  textLine("Falha ao ler /teste.txt", 76, red);
  textLine("Confira nome e local do arquivo.", 96, ink);
  textLine(errorText.substring(0, 34), 122, red);
  textLine(errorText.substring(34, 68), 138, red);
}

display.drawLine(10, h - 34, w - 10, h - 34, gray);
textLine("ESC para sair", h - 22, blue);

while (true) {
  if (keyboard.getEscPress()) break;
  delay(30);
}
