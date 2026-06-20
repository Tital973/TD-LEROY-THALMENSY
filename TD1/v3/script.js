
const formulaire = document.getElementById('form');

const tableau = document.getElementById('table');

formulaire.addEventListener("submit",function(e){

    e.preventDefault();

    const port = document.getElementById("port").value;
    const ipSource = document.getElementById("ip-source").value;
    const typeAlerte = document.getElementById("type-alerte").value;
    const severite = document.getElementById("severite").value;

    const action = document.querySelector('input[name="action"]:checked');


    if (port==="" || ipSource===""){
        alert("Veuillez remplir le port et l'adresse IP source.");
        return;
    }

    if (action === null) {
        alert("Veuillez choisir une action : Autoriser ou Bloquer.");
        return;
    }

    const ligne= document.createElement("tr");
    const id= tableau.rows.length+1;
    const date = new Date().toLocaleDateString("fr-FR");

    ligne.innerHTML =` <td>${id}</td> <td>${date}</td> <td>${ipSource}</td> <td>${typeAlerte}</td> <td>${severite}</td> `;

    tableau.appendChild(ligne);
    alert("Alerte ajoutée avec succès !");
    formulaire.reset();
});