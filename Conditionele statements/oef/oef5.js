const leeftijd = parseInt(prompt("Geef je leeftijd in:"));
const volwasseneAanwezig = prompt("is er een volwassene mee? (ja/nee)").toLowerCase();

const antwoord = document.getElementById("antwoord");

if (leeftijd >= 18 || volwasseneAanwezig === "ja") {
    antwoord.innerHTML = "Je mag binnen.";
} else {
    antwoord.innerHTML = "Je bent niet volwassen en er is geen volwassene aanwezig, je mag niet binnen.";
}

