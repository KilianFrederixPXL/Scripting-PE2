const score = prompt("Voer je score in:");
/**
 * 'const' is een keyword
 * 'score' is een constante variabele
 * = is de toekenningoperator
 * prompt() is een functie die een invoervenster toont aan de gebruiker
 * De waarde die de gebruiker invoert wordt toegewezen aan de constante variabele 'score'
 */

/**
 * if is een conditioneel statement
 * (score >= 10) is de voorwaarde die wordt geëvalueerd
 * >= is de vergelijkingsoperator
 * score bevat de waarde die de gebruiker heeft ingevoerd (string)
 * 10 is een number
 *
 * De voorwaarde evalueert of de waarde van 'score' groter dan of gelijk aan 10 is
 * Omdat 'score' een string is, wordt deze automatisch geconverteerd naar een number voor de vergelijking
 * Als de voorwaarde waar (true) is, wordt het codeblok na de if-statement uitgevoerd
 * Als de voorwaarde niet waar (false) is, wordt het code
 */
if (score >= 10) {
    console.log("Je hebt geslaagd!");
} else {
    console.log("Je bent niet geslaagd.");
}