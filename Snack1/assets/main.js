/*
Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.

Snack2**
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
*/

//definire un array di oggetti
const biciDaCorsa = [
    {nome : 'Bianchi', peso : 7.5},
    {nome : 'Specialized', peso : 6.8},
    {nome : 'Trek', peso : 7.2},
    {nome : 'Cannondale', peso : 6.5},
    {nome : 'Giant', peso : 7.0}
]

//cercare la bici con peso minore
let pesoMinore = biciDaCorsa[0].peso

for (let i = 1; i < biciDaCorsa.length; i++) {
    const thisPeso = biciDaCorsa[i].peso;

    if (thisPeso < pesoMinore) {
         pesoMinore = thisPeso        
    } 
}
//console.log(pesoMinore);
//prendo il paragrafo nella DOM
const result = document.getElementById('result')
//console.log(result);
//inserisco del testo al suo interno
result.textContent = `Peso minore: ${pesoMinore}Kg`