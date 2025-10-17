/*
Snack2**
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
*/

//Creare un array di oggetti di squadre di calcio.
//Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
const squadre = [
    {nome : 'Juventus', puntiFatti : 0, falliSubiti : 0},
    {nome : 'Inter', puntiFatti : 0, falliSubiti : 0},
    {nome : 'Lazio', puntiFatti : 0, falliSubiti : 0},
    {nome : 'Napoli', puntiFatti : 0, falliSubiti : 0},
    {nome : 'Roma', puntiFatti : 0, falliSubiti : 0}
]

//Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”
for (const key in squadre) {

    const element = squadre[key];
    element.puntiFatti = Math.floor(Math.random() * 100);
    element.falliSubiti = Math.floor(Math.random() * 50);
}
console.log(squadre);

//creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console

const falliSubiti = []

for (const key in squadre) {
    
    const element = squadre[key];
    falliSubiti.push(`${element.nome}, ${element.falliSubiti}`)
    
}
console.log(falliSubiti);
