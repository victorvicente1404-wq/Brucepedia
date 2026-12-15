// Brucepedia SD browser smoke test for Bruce 1.17 / CYD
// Tests storage.readdir() against the SD card root.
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

function line(text, y, color) {
  display.setTextColor(color || ink, white);
  display.setTextSize(1);
  display.drawText(text, 10, y);
}

display.fill(white);
display.setTextColor(blue, white);
display.setTextSize(2);
display.drawText("Brucepedia", 10, 10);
line("SD card - directory test", 42, ink);
display.drawLine(10, 60, w - 10, 60, gray);

var entries = null;
var errorText = "";

try {
  entries = storage.readdir({ fs: "sd", path: "/" });
} catch (e) {
  errorText = String(e);
}

if (entries !== null) {
  line("Leitura da pasta raiz OK!", 76, green);
  line("Itens encontrados: " + entries.length, 96, ink);

  var maxItems = entries.length;
  if (maxItems > 6) maxItems = 6;

  for (var i = 0; i < maxItems; i++) {
    var name = String(entries[i]);
    if (name.length > 34) name = name.substring(0, 31) + "...";
    line((i + 1) + ". " + name, 118 + i * 16, ink);
  }

  if (entries.length === 0) {
    line("A pasta raiz parece vazia.", 118, red);
  }
} else {
  line("Nao foi possivel listar o SD.", 76, red);
  line("Erro:", 100, ink);
  line(errorText.substring(0, 34), 118, red);
  line(errorText.substring(34, 68), 134, red);
}

display.drawLine(10, h - 34, w - 10, h - 34, gray);
line("ESC para sair", h - 22, blue);

while (true) {
  if (keyboard.getEscPress()) {
    break;
  }
  delay(30);
}
