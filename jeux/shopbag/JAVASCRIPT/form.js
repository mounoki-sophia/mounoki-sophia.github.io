// Formulaire de création de compte : vérifie chaque champ
// et affiche toutes les erreurs sous le formulaire.
document.getElementById("insc").addEventListener("submit", function (e) {
    e.preventDefault(); // la page ne se recharge pas
    var erreurs = [];
    var nom = document.getElementById("nom").value.trim();
    var mail = document.getElementById("mail").value.trim();
    var tel = document.getElementById("tel").value.trim();
    var mdp1 = document.getElementById("mdp1").value;
    var mdp2 = document.getElementById("mdp2").value;

    if (!nom) erreurs.push("Veuillez saisir votre nom.");
    if (!mail) erreurs.push("Veuillez saisir votre adresse mail.");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) erreurs.push("L'adresse mail n'est pas valide.");
    if (!tel) erreurs.push("Veuillez saisir votre numéro de téléphone.");
    else if (!/^[0-9+ .]{10,15}$/.test(tel)) erreurs.push("Le numéro de téléphone n'est pas valide.");
    if (!mdp1) erreurs.push("Veuillez créer votre mot de passe.");
    else if (mdp1.length < 8) erreurs.push("Le mot de passe doit contenir au moins 8 caractères.");
    if (!mdp2) erreurs.push("Veuillez confirmer votre mot de passe.");
    else if (mdp1 !== mdp2) erreurs.push("Les deux mots de passe ne sont pas identiques.");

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
        zone.textContent = "Inscription bien faite, bienvenue " + nom + " ! (démonstration)";
        this.reset();
    }
});

document.getElementById("insc").addEventListener("reset", function () {
    var zone = document.getElementById("erreur");
    if (zone.className.indexOf("succes") === -1) zone.textContent = "";
});
