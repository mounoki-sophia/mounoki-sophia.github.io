// Panier de Shop Bag : enregistré dans le navigateur (localStorage),
// il est partagé entre toutes les pages du site.

var CLE_PANIER = "shopbag-panier";

function lirePanier() {
    try {
        return JSON.parse(localStorage.getItem(CLE_PANIER)) || [];
    } catch (e) {
        return [];
    }
}

function ecrirePanier(panier) {
    try {
        localStorage.setItem(CLE_PANIER, JSON.stringify(panier));
    } catch (e) { }
    majCompteur();
}

function prixEnNombre(texte) {
    return parseFloat(String(texte).replace(/[^0-9.,]/g, "").replace(",", ".")) || 0;
}

function formatPrix(n) {
    return "£" + n.toFixed(2);
}

// Petit compteur rouge sur l'icône du panier, sur toutes les pages
function majCompteur() {
    var nb = 0;
    lirePanier().forEach(function (a) { nb += a.quantite; });
    document.querySelectorAll("a.cat").forEach(function (lien) {
        lien.setAttribute("href", "paniers.html");
        lien.setAttribute("aria-label", "Voir le panier");
        var bulle = lien.querySelector(".compteur");
        if (!bulle) {
            bulle = document.createElement("span");
            bulle.className = "compteur";
            lien.appendChild(bulle);
        }
        bulle.textContent = nb;
        bulle.style.display = nb > 0 ? "inline-block" : "none";
    });
}

// Message court en bas de l'écran
function afficherMessage(texte) {
    var m = document.querySelector(".toast");
    if (!m) {
        m = document.createElement("div");
        m.className = "toast";
        m.setAttribute("role", "status");
        document.body.appendChild(m);
    }
    m.textContent = texte;
    m.classList.add("visible");
    clearTimeout(m.minuteur);
    m.minuteur = setTimeout(function () { m.classList.remove("visible"); }, 2500);
}

// --- Pages produit (p1.html à p10.html) : bouton « Ajouter au panier » ---
function initPageProduit() {
    var bouton = document.querySelector(".i .btn");
    if (!bouton) return;
    bouton.setAttribute("href", "#");
    bouton.addEventListener("click", function (e) {
        e.preventDefault();
        var zone = document.querySelector(".i");
        var taille = document.getElementById("taille");
        var champQte = zone.querySelector('input[type="number"]');
        if (taille && taille.selectedIndex <= 0) {
            afficherMessage("Veuillez sélectionner une taille.");
            taille.focus();
            return;
        }
        var quantite = Math.max(1, parseInt(champQte && champQte.value, 10) || 1);
        var article = {
            nom: zone.querySelector("h1").textContent.trim(),
            prix: prixEnNombre(zone.querySelector("h4").textContent),
            image: document.querySelector(".I img").getAttribute("src"),
            taille: taille ? taille.options[taille.selectedIndex].text : "",
            quantite: quantite
        };
        var panier = lirePanier();
        var deja = panier.find(function (a) { return a.nom === article.nom && a.taille === article.taille; });
        if (deja) deja.quantite += quantite;
        else panier.push(article);
        ecrirePanier(panier);
        afficherMessage(article.nom + " ajouté au panier (" + quantite + ").");
    });
    var champQte = document.querySelector('.i input[type="number"]');
    if (champQte) { champQte.min = 1; champQte.max = 20; }
}

// --- Page panier (paniers.html) ---
function initPagePanier() {
    var table = document.querySelector(".ptcat_pan table");
    if (!table) return;
    var corps = table.querySelector("tbody");
    var pied = table.querySelector("tfoot");
    var boutonAchat = document.querySelector(".ptcat_pan .p .butn");

    function afficher() {
        var panier = lirePanier();
        corps.innerHTML = "";
        var total = 0;
        if (panier.length === 0) {
            var ligneVide = document.createElement("tr");
            var cellule = document.createElement("td");
            cellule.colSpan = 3;
            cellule.className = "vide";
            cellule.innerHTML = 'Votre panier est vide. <a href="produit.html">Découvrir nos produits</a>';
            ligneVide.appendChild(cellule);
            corps.appendChild(ligneVide);
        }
        panier.forEach(function (a, i) {
            var sousTotal = a.prix * a.quantite;
            total += sousTotal;
            var tr = document.createElement("tr");
            tr.innerHTML =
                '<td><div class="crt"><img alt=""><div class="Y"><p></p><small></small><br>' +
                '<a href="#" class="retirer">Retirer</a></div></div></td>' +
                '<td><input type="number" min="1" max="20" aria-label="Quantité"></td>' +
                '<td class="u"></td>';
            tr.querySelector("img").src = a.image;
            tr.querySelector("p").textContent = a.nom;
            tr.querySelector("small").textContent = "prix : " + formatPrix(a.prix) + (a.taille ? " · taille " + a.taille : "");
            var champ = tr.querySelector("input");
            champ.value = a.quantite;
            tr.querySelector(".u").textContent = formatPrix(sousTotal);
            champ.addEventListener("change", function () {
                var p = lirePanier();
                p[i].quantite = Math.min(20, Math.max(1, parseInt(champ.value, 10) || 1));
                ecrirePanier(p);
                afficher();
            });
            tr.querySelector(".retirer").addEventListener("click", function (e) {
                e.preventDefault();
                var p = lirePanier();
                p.splice(i, 1);
                ecrirePanier(p);
                afficher();
            });
            corps.appendChild(tr);
        });
        pied.innerHTML = '<tr class="total"><td></td><td>Total</td><td class="u"></td></tr>';
        pied.querySelector(".u").textContent = formatPrix(total);
    }

    if (boutonAchat) {
        boutonAchat.setAttribute("href", "#");
        boutonAchat.addEventListener("click", function (e) {
            e.preventDefault();
            if (lirePanier().length === 0) {
                afficherMessage("Votre panier est vide.");
                return;
            }
            ecrirePanier([]);
            afficher();
            afficherMessage("Merci ! Votre commande a bien été enregistrée (démonstration).");
        });
    }
    afficher();
}

document.addEventListener("DOMContentLoaded", function () {
    majCompteur();
    initPageProduit();
    initPagePanier();
});
