
function majHumidite() {
    let humidite = Math.floor(Math.random() * 101); // Valeur entre 0 et 100%
    document.getElementById("pourcent").textContent = humidite;

    // Message selon l'humidité
    let message = "";
    if (humidite < 30) {
        message = "Air trop sec 🚨";
    } else if (humidite < 60) {
        message = "Humidité correcte ✅";
    } else {
        message = "Air trop humide 🌧️";
    }
    document.getElementById("result").textContent = message;
}


