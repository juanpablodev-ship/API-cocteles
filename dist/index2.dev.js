"use strict";

var fs = require('fs');

var express = require('express');

var fetch = require('node-fetch');

var app = express();
var port = 3000;
app.use(express["static"]('public'));

var getCocktailData = function getCocktailData() {
  var numCocktails, cocktails, i, res, data, tableRows, htmlTemplate;
  return regeneratorRuntime.async(function getCocktailData$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          numCocktails = 15; // cantidad de cócteles

          cocktails = [];
          i = 0;

        case 4:
          if (!(i < numCocktails)) {
            _context.next = 15;
            break;
          }

          _context.next = 7;
          return regeneratorRuntime.awrap(fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php'));

        case 7:
          res = _context.sent;
          _context.next = 10;
          return regeneratorRuntime.awrap(res.json());

        case 10:
          data = _context.sent;
          cocktails.push(data.drinks[0]);

        case 12:
          i++;
          _context.next = 4;
          break;

        case 15:
          // generar filas de tabla
          tableRows = cocktails.map(function (drink) {
            return "\n  <div class=\"card\" onclick=\"showRecipe(".concat(drink.idDrink, ")\">\n    <img src=\"").concat(drink.strDrinkThumb, "\" alt=\"").concat(drink.strDrink, "\">\n    <h3>").concat(drink.strDrink, "</h3>\n  </div>\n");
          }).join(''); // leer plantilla HTML y reemplazar marcador

          htmlTemplate = fs.readFileSync('./public/index2.html', 'utf-8').replace('<!-- datos tabla -->', tableRows); // escribir archivo final

          fs.writeFileSync('./public/datosApi.html', htmlTemplate);
          console.log(' Archivo datosApi.html creado exitosamente');
          _context.next = 24;
          break;

        case 21:
          _context.prev = 21;
          _context.t0 = _context["catch"](0);
          console.error(' Error al obtener datos de TheCocktailDB:', _context.t0);

        case 24:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 21]]);
};

getCocktailData().then(function () {
  app.get('/', function (req, res) {
    res.sendFile(__dirname + '/public/datosApi.html');
  });
});
app.listen(port, function () {
  return console.log("\uD83D\uDE80 Servidor corriendo en http://localhost:".concat(port));
});