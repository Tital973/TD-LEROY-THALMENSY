<template>
    <div>
        <header>
            <img src="/logo.png" alt="Logo du serveur" width="80">
            <h1>Serveur Sécurité - Monitoring</h1>
        </header>
        <main>
            <section>
                <h2>Alertes de sécurité</h2>
                <table border="1">
                    <caption>Liste des alertes détectées</caption>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Date</th>
                            <th>Adresse IP source</th>
                            <th>Type d’alerte</th>
                            <th>Niveau de sévérité</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="alerte in alertes" :key="alerte.id">
                            <td>{{ alerte.id }}</td>
                            <td>{{ alerte.date }}</td>
                            <td>{{ alerte.ipSource }}</td>
                            <td>{{ alerte.typeAlerte }}</td>
                            <td>{{ alerte.severite }}</td>
                        </tr>
                    </tbody>
                </table>
            </section>
            <section>
                <h2>Ajouter une règle</h2>
                <form @submit.prevent="ajouterAlerte">
                    <div class= "champ">
                        <label for= "port">Port:</label>
                        <input type= "number" id= "port" v-model= "formulaire.port" required>
                    </div>
                    <div class= "champ">
                        <label for= "ip-source">IP Source:</label>
                        <input type="text" id="ip-source" v-model="formulaire.ipSource" required>
                    </div>
                    <div class = "champ">
                        <label for= "type-alerte">Type d’alerte :</label>
                        <select id= "type-alerte" v-model="formulaire.typeAlerte">
                            <option value= "Intrusion">Intrusion</option>
                            <option value= "Scan de port">Scan de port</option>
                            <option value= "Malware">Malware</option>
                            <option value= "Connexion suspecte">Connexion suspecte</option>
                        </select>
                    </div>
                    <div class ="champ">
                        <label for= "severite">Niveau de sévérité :</label>
                        <select id= "severite" v-model="formulaire.severite">
                            <option value= "Faible">Faible</option>
                            <option value= "Moyenne">Moyenne</option>
                            <option value ="Élevée">Élevée</option>
                            <option value= "Critique">Critique</option>
                        </select>
                    </div>
                    <p>Action:</p>
                    <div class= "radio">
                        <input type ="radio" id="autoriser" value="Autoriser" v-model="formulaire.action">
                        <label for= "autoriser">Autoriser</label>
                    </div>
                    <div class= "radio">
                        <input
                            type= "radio"
                            id= "bloquer"
                            value= "Bloquer"
                            v-model= "formulaire.action">
                        <label for= "bloquer">Bloquer</label>
                    </div>
                    <button type= "submit">Ajouter</button>
                    <p class= "message">{{ message }}</p>
                </form>
            </section>
            <section>
                <h2>Veille sécurité</h2>
                <article>
                    <h3>Nouvelle faille détectée </h3>
                    <p>
                        Une vulnérabilité critique a été identifiée sur certains serveurs web.
                        Elle peut permettre à un attaquant d’accéder à des ressources sensibles.
                    </p>
                    <a href="https://www.cert.ssi.gouv.fr/" target="_blank">
                        Lire le rapport
                    </a>
                </article>
                <article>
                    <h3>Mise à jour de sécurité</h3>
                    <p>
                        Un correctif important est disponible pour plusieurs systèmes Linux.
                        Il est recommandé de mettre les serveurs à jour rapidement.
                    </p>
                    <a href="https://www.ssi.gouv.fr/" target="_blank">
                        Voir les détails
                    </a>
                </article>
            </section>
        </main>
    </div>
</template>

<script>
export default {
    name: "App",
    data() {
        return {
            alertes: [
                {
                    id: "001",
                    date: "03/05/2026",
                    ipSource: "192.168.1.10",
                    typeAlerte: "Intrusion",
                    severite: "Élevée"
                },
                {
                    id: "002",
                    date: "03/05/2026" ,
                    ipSource: "10.0.0.5",
                    typeAlerte: "Scan de port",
                    severite: "Moyenne"
                }
            ],
            formulaire: {
                port: "",
                ipSource: "",
                typeAlerte: "Intrusion",
                severite: "Faible" ,
                action: ""
            },
            message: ""
        };
    },
    methods: {
        ajouterAlerte() {
            if (
                this.formulaire.port === "" ||
                this.formulaire.ipSource === "" ||
                this.formulaire.action === ""
            ) {
                this.message= "Veuillez remplir tous les champs et choisir une action.";
                return;
            }
            const nouvelId= String(this.alertes.length+1).padStart(3,"0");
            const date= new Date().toLocaleDateString("fr-FR");

            this.alertes.push({
                id: nouvelId,
                date: date,
                ipSource: this.formulaire.ipSource,
                typeAlerte: this.formulaire.typeAlerte,
                severite: this.formulaire.severite
            });
            this.message = "Alerte ajoutée avec succès !";
            this.formulaire = {
                port: "",
                ipSource: "",
                typeAlerte: "Intrusion",
                severite: "Faible",
                action: ""
            };
        }
    }
};
</script>

<style>
body {
    font-family: Arial, Helvetica, sans-serif;
    margin: 0;
    background-color: #f4f8fb;
    color: #222222;
}

main {
    width: 90%;
    margin: 30px auto;
}

header {
    background-color: #003b5c;
    color: white;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 20px;
}

header img {
    background-color: white;
    padding: 8px;
    border-radius: 8px;
}

header h1 {
    margin: 0;
    font-size: 28px;
}

section {
    background-color: white;
    margin-bottom: 30px;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

section h2 {
    color: #003b5c;
    margin-top: 0;
}

table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}

caption {
    font-weight: bold;
    margin-bottom: 10px;
}

th {
    background-color: #003b5c;
    color: white;
    padding: 12px;
    border: 1px solid #cccccc;
}

td {
    padding: 10px;
    border: 1px solid #cccccc;
    text-align: center;
}

tbody tr:nth-child(even) {
    background-color: #eaf2f8;
}

form {
    margin-top: 15px;
}

.champ {
    margin-bottom: 15px;
}

label {
    font-weight: bold;
}

input,
select {
    width: 100%;
    padding: 8px;
    margin-top: 5px;
    border: 1px solid #bbbbbb;
    border-radius: 5px;
}

.radio {
    margin-bottom: 10px;
}

.radio input {
    width: auto;
}

button {
    background-color: #003b5c;
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background-color: #005f8f;
}

.message {
    color: #003b5c;
    font-weight: bold;
}

article {
    border: 1px solid #d0d7de;
    padding: 15px;
    margin-bottom: 15px;
    border-radius: 8px;
    background-color: #f9fbfc;
}

article h3 {
    color: #005f8f;
    margin-top: 0;
}

article a {
    color: #003b5c;
    font-weight: bold;
    text-decoration: none;
}

article a:hover {
    text-decoration: underline;
}
</style>
