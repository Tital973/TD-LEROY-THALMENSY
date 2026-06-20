const recherche = document.getElementById("recherche");
const catalogue = document.getElementById("catalogue");
const formulaire = document.getElementById("formulaire-produit");
const messageResultat = document.getElementById("aucun-resultat");
const messageErreur = document.getElementById("erreur");

messageResultat.style.display = "none";

recherche.addEventListener("input", function () {
    const texteRecherche= recherche.value.toLowerCase();
    const produits =document.querySelectorAll(".carte-produit");
    let produitTrouve= false;
    produits.forEach(function (produit) {
        const nomProduit = produit.querySelector("h2").textContent.toLowerCase();
        if (nomProduit.includes(texteRecherche)) {
            produit.style.display= "block";
            produitTrouve= true;
        } else {
            produit.style.display = "none";
        }
    });
    if (produitTrouve) {
        messageResultat.style.display= "none";
    } else {
        messageResultat.style.display= "block";
    }
});

formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();
    const nom = document.getElementById("nom").value;
    const description = document.getElementById("description").value;
    const prix = document.getElementById("prix").value;
    const statut = document.getElementById("statut").value;
    if (nom === "" || description === "" || prix === "") {
        messageErreur.textContent = "Tous les champs doivent être remplis.";
        return;
    }
    messageErreur.textContent = "";
    let texteStatut = "";
    if (statut=== "en-stock") {
        texteStatut= "En stock";
    } else if (statut=== "promotion") {
        texteStatut= "Promotion";
    } else {
        texteStatut= "Rupture de stock";
    }
    const nouveauProduit = document.createElement("article");
    nouveauProduit.className = "carte-produit";
    nouveauProduit.innerHTML =
        '<div class="contenu-carte">' +
            "<h2>" + nom + "</h2>" +
            '<p class="description">' + description + "</p>" +
            '<p class="prix">Prix : ' + prix + " €</p>" +
            '<p class="statut ' + statut + '">' + texteStatut + "</p>" +
        "</div>";
    catalogue.appendChild(nouveauProduit);
    formulaire.reset();
});