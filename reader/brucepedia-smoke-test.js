// Brucepedia BJS smoke test for Bruce 1.17
// Copy this file to the SD card and launch it from Bruce > Scripts.
// Checks basic drawing, Portuguese text rendering and keyboard input.
// This is NOT a ZIM reader yet.

var display = require("display");
var keyboard = require("keyboard");
var screenW = display.width();
var screenH = display.height();

var white = display.color(248, 248, 248);
var ink = display.color(35, 45, 58);
var blue = display.color(35, 105, 190);
var gray = display.color(215, 220, 226);

display.fillScreen(white);
display.drawFillRect(0, 0, screenW, 34, blue);
display.setTextColor(white, blue);
display.setTextSize(2);
display.drawText("Brucepedia", 10, 8);

display.setTextColor(ink, white);
display.setTextSize(1);
display.drawText("Bruce 1.17 - BJS smoke test", 10, 48);
display.drawLine(10, 66, screenW - 20, 66, gray);

display.setTextSize(2);
display.drawText("Ação, coração,", 10, 82);
display.drawText("açúcar e informação", 10, 106);

display.setTextSize(1);
display.drawText("UTF-8: á é í ó ú â ê ô ã õ ç", 10, 142);
display.drawText("Se os acentos aparecerem corretos,", 10, 166);
display.drawText("a fonte passou neste teste visual.", 10, 180);

display.drawLine(10, screenH - 34, screenW - 20, screenH - 34, gray);
display.setTextColor(blue, white);
display.drawText("Pressione qualquer botão para sair", 10, screenH - 22);

while (!keyboard.getAnyPress()) {
  delay(30);
}
