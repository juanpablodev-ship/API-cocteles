const fs = require('fs');
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const port = 3000;

app.use(express.static('public'));

const getCocktailData = async () => {
  try {
    const numCocktails = 15;
     // cantidad de cócteles
    const cocktails = [];
    for (let i = 0; i < numCocktails; i++) {
      const res = await fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php');
      const data = await res.json();
      cocktails.push(data.drinks[0]);
    }

    // generar filas de tabla
    const tableRows = cocktails.map(drink => `
  <div class="card" onclick="showRecipe(${drink.idDrink})">
    <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
    <h3>${drink.strDrink}</h3>
  </div>
`).join('');


    // leer plantilla HTML y reemplazar marcador
    const htmlTemplate = fs.readFileSync('./public/index2.html', 'utf-8')
     .replace('<!-- datos tabla -->', tableRows)

    // escribir archivo final
    fs.writeFileSync('./public/datosApi.html', htmlTemplate);
    console.log(' Archivo datosApi.html creado exitosamente');
  } catch (error) {
    console.error(' Error al obtener datos de TheCocktailDB:', error);
  }
};

getCocktailData().then(() => {
  app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/datosApi.html');
  });
});

app.listen(port, () => console.log(`🚀 Servidor corriendo en http://localhost:${port}`));
