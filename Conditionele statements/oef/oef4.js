const voornaam = "kilian";
const achternaam = "Frederix";
const leeftijd = parseInt(prompt("Wat is je leeftijd?"));
const lievelingskleur = prompt("Wat is je lievelingskleur?");

const antwoord = document.getElementById("antwoord");

if (leeftijd >= 18 ) {
    antwoord.innerText = `Mijn naam is ${voornaam} ${achternaam}, ik ben volwassen en mijn lievelingskleur is ${lievelingskleur.toLowerCase()}.`;
} else if (leeftijd < 18 ) {
    antwoord.innerText = `Mijn naam is ${voornaam} ${achternaam}, ik ben minderjarig en mijn lievelingskleur is ${lievelingskleur.toLowerCase()}.`;
}