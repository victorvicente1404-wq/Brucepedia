// Brucepedia input test for Bruce 1.17 / CYD
// Tests Bruce navigation flags and the generic AnyPress event.
// This does NOT expose touch coordinates; it only detects that an input occurred.

var display = require("display");
var keyboard = require("keyboard");

var w = display.width();
var h = display.height();

var white = display.color(248, 248, 248);
var ink = display.color(35, 45, 58);
var blue = display.color(35, 105, 190);
var gray = display.color(215, 220, 226);
var green = display.color(35, 145, 95);

function drawBase() {
  display.fill(white);
  display.setTextColor(blue, white);
  display.setTextSize(2);
  display.drawText("Brucepedia", 10, 10);

  display.setTextColor(ink, white);
  display.setTextSize(1);
  display.drawText("Bruce 1.17 - input test", 10, 42);
  display.drawLine(10, 60, w - 10, 60, gray);

  display.drawText("Toque na tela para testar.", 10, 78);
  display.drawText("Se houver botoes, teste-os tambem.", 10, 96);
  display.drawText("Aguarde a identificacao abaixo.", 10, 114);
  display.drawLine(10, h - 34, w - 10, h - 34, gray);
  display.setTextColor(gray, white);
  display.drawText("Reinicie o script para repetir.", 10, h - 22);
}

drawBase();

var count = 0;

while (true) {
  var prev = keyboard.getPrevPress();
  var next = keyboard.getNextPress();
  var select = keyboard.getSelPress();
  var back = keyboard.getEscPress();
  var any = keyboard.getAnyPress();

  if (prev || next || select || back || any) {
    count++;
    display.drawFillRect(10, 145, w - 20, 58, white);
    display.setTextColor(green, white);
    display.setTextSize(2);
    display.drawText("Entrada detectada!", 10, 148);

    display.setTextColor(ink, white);
    display.setTextSize(1);

    var kind = "Toque ou entrada generica";
    if (prev) kind = "PREV / voltar";
    else if (next) kind = "NEXT / avancar";
    else if (select) kind = "SELECT / confirmar";
    else if (back) kind = "ESC / cancelar";

    display.drawText(kind, 10, 176);
    display.drawText("Eventos: " + count, 10, 190);

    delay(350);
    drawBase();
    display.setTextColor(ink, white);
    display.drawText("Ultimo: " + kind, 10, 138);
    display.drawText("Eventos: " + count, 10, 152);
  }

  delay(25);
}
