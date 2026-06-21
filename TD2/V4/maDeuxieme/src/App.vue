<template>
    <main>
        <header class ="entete">
            <h1>Catalogue de produits</h1>
            <div class= "zone-recherche">
                <label for= "recherche">Rechercher un produit:</label>
                <input id="recherche" v-model="recherche" type="search" placeholder="Nom du produit">
            </div>
        </header>
        <section class ="ajout-produit">
            <h2>Ajouter un produit</h2>
            <form @submit.prevent= "ajouterProduit">
                <input v-model= "nouveauProduit.nom" type= "text" placeholder= "Nom du produit">
                <input v-model= "nouveauProduit.description" type= "text" placeholder= "Description">
                <input v-model = "nouveauProduit.prix" type= "number" placeholder="Prix">
                <select v-model= "nouveauProduit.statut">
                    <option value= "en-stock">En stock</option>
                    <option value= "promotion">Promotion</option>
                    <option value= "rupture">Rupture de stock</option>
                </select>
                <button type="submit">Ajouter</button>
            </form>
            <p id= "erreur">{{ erreur }}</p>
        </section>
        <p v-if="produitsFiltres.length === 0" id="aucun-resultat">Aucun produit ne correspond à la recherche.</p>
        <section id="catalogue">
            <article v-for= "produit in produitsFiltres" :key= "produit.id" class= "carte-produit">
                <img v-if ="produit.image" :src= "produit.image" :alt= "produit.nom">
                <div class="contenu-carte">
                    <h2>{{ produit.nom }}</h2>
                    <p class="description"> {{ produit.description }}</p>
                    <p class="prix"> Prix : {{ produit.prix }} € </p>
                    <p :class="['statut',produit.statut]">{{ texteStatut(produit.statut) }}</p>
                </div>
            </article>
        </section>
    </main>
</template>

<script>
export default {
    name: "App",
    data(){
        return {
            recherche: "",
            produits:[
                {
                    id: 1,
                    nom: "Ordinateur portable",
                    description : "Un ordinateur léger adapté au travail et aux études, spécial FC Barcelone.",
                    prix : 899,
                    statut: "en-stock",
                    image:"/pc.png"
                },
                {
                    id: 2,
                    nom: "Clavier mécanique",
                    description : "Clavier rétroéclairé avec touches silencieuses.",
                    prix : 79,
                    statut: "promotion",
                    image:"/image.jpeg"
                },
                {
                    id: 3,
                    nom: "Casque audio",
                    description : "Casque confortable avec réduction de bruit.",
                    prix : 129,
                    statut: "rupture",
                    image:"/casque.jpeg"
                }
            ],

            nouveauProduit: {
                nom: "",
                description : "",
                prix : "",
                statut: "en-stock"
            },
            erreur: ""
        };
    },
    computed: {
        produitsFiltres() {
            const texteRecherche= this.recherche.toLowerCase();
            return this.produits.filter((produit) =>
                produit.nom.toLowerCase().includes(texteRecherche)
            );
        }
    },
    methods: {
        ajouterProduit() {
            if (this.nouveauProduit.nom === "" || this.nouveauProduit.description === "" || this.nouveauProduit.prix === ""){
                this.erreur = "Tous les champs doivent être remplis.";
                return;
            }
            this.produits.push({
                id: Date.now(),
                nom: this.nouveauProduit.nom,
                description: this.nouveauProduit.description,
                prix: this.nouveauProduit.prix,
                statut: this.nouveauProduit.statut,
                image: ""
            });
            this.erreur= "";
            this.nouveauProduit= {
                nom: "",
                description : "",
                prix: "",
                statut: "en-stock"
            };
        },
        texteStatut(statut) {
            if (statut === "en-stock") {
                return "En stock";
            }
            if (statut === "promotion") {
                return "Promotion";
            }
            return "Rupture de stock";
        }
    }
};
</script>

<style>
body {
    font-family: Arial, sans-serif;
    background-color: #f3f6f8;
    margin: 0;
    padding: 30px;
}

main {
    max-width: 1000px;
    margin: auto;
}

.entete {
    background-color: #24468f;
    color: white;
    padding: 12px 20px;
    margin-bottom: 15px;
    text-align: right;
}

.entete h1 {
    margin: 0 0 8px 0;
    font-size: 24px;
}

.zone-recherche {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
}

.zone-recherche label {
    font-size: 13px;
}

.zone-recherche input {
    width: 220px;
    padding: 7px;
    border: none;
    border-radius: 3px;
}

#catalogue {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 15px;
}

.carte-produit {
    background-color: white;
    padding: 15px;
    text-align: center;
    border-radius: 6px;
    box-shadow: 0 2px 6px #cccccc;
}

.carte-produit img {
    width: 80px;
    height: 80px;
    object-fit: contain;
}

.carte-produit h2 {
    font-size: 18px;
    margin: 10px 0;
}

.description {
    font-size: 14px;
    color: #555555;
}

.prix {
    color: #24468f;
    font-weight: bold;
}

.statut {
    display: block;
    padding: 5px;
    margin-top: 10px;
    border-radius: 3px;
    font-weight: bold;
    font-size: 13px;
}

.en-stock {
    background-color: #c8f7dd;
    color: #146c43;
}

.promotion {
    background-color: #fff0b3;
    color: #8a6300;
}

.rupture {
    background-color: #ffd1d1;
    color: #9b1c1c;
}

.ajout-produit {
    background-color: white;
    padding: 15px;
    margin-top: 15px;
    margin-bottom: 15px;
}

.ajout-produit input,
.ajout-produit select,
.ajout-produit button {
    padding: 6px;
    margin: 3px;
}

.ajout-produit button {
    background-color: #24468f;
    color: white;
    border: none;
}

#erreur {
    color: red;
}

#aucun-resultat {
    color: red;
    font-weight: bold;
    text-align: center;
}
</style>
