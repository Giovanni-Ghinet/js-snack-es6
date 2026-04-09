// Array di oggetti con le squadre di calcio
const squadre = [
    {
        nome: "Juventus",
        punti: 0,
        falliSubiti: 0
    },
    {
        nome: "Inter",
        punti: 0,
        falliSubiti: 0
    },
    {
        nome: "Milan",
        punti: 0,
        falliSubiti: 0
    },
    {
        nome: "Roma",
        punti: 0,
        falliSubiti: 0
    },
    {
        nome: "Napoli",
        punti: 0,
        falliSubiti: 0
    }
];

// Funzione per generare un numero casuale tra min e max
function generaNumeroCasuale(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Ciclo per scorrere su ogni squadra nell'array
// Assegna valori casuali ai punti da 0 a 100 e falli subiti da 0 a 50
for (let squadra of squadre) {
    squadra.punti = generaNumeroCasuale(0, 100);
    squadra.falliSubiti = generaNumeroCasuale(0, 50);
}

// Creazione di un nuovo array che contiene solo nome e falli subiti
const squadreConFalli = [];

// Ciclo per estrarre le proprietà da ogni squadra
for (let squadra of squadre) {
    // Creazione di un nuovo oggetto con solo nome e falli subiti
    const squadraSemplificata = {
        nome: squadra.nome,
        falliSubiti: squadra.falliSubiti
    };
    // li aggiunge nel nuovo array
    squadreConFalli.push(squadraSemplificata);
}

for (let squadra of squadreConFalli) {
    // Uso for in per scorrere sulle proprietà dell'oggetto
    let dettaglioSquadra = "";
    for (let proprieta in squadra) {
        dettaglioSquadra += `${proprieta}: ${squadra[proprieta]} `;
    }
    console.log(dettaglioSquadra);
}
