// Formulaire de connexion : vérifie les champs et affiche le résultat sous le formulaire.
document.getElementById("insc").addEventListener("submit", function (e) {
    e.preventDefault(); // la page ne se recharge pas
    var erreurs = [];
    var nom = document.getElementById("nom").value.trim();
    var mdp = document.getElementById("mdp").value;

    if (!nom) erreurs.push("Veuillez saisir votre nom ou adresse mail.");
    if (!mdp) erreurs.push("Veuillez saisir votre mot de passe.");

    var zone = document.getElementById("erreur");
    zone.innerHTML = "";
    zone.className = erreurs.length ? "message erreur" : "message succes";
    if (erreurs.length) {
        erreurs.forEach(function (texte) {
            var ligne = document.createElement("div");
            ligne.textContent = texte;
            zone.appendChild(ligne);
        });
    } else {
        zone.textContent = "Connexion bien faite, bonjour " + nom + " ! (démonstration)";
        this.reset();
    }
});
