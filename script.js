
let titre = document.getElementById("titre");

if (titre) {
    titre.addEventListener("click", function () {
        titre.style.color = "gold";
        titre.style.cursor = "pointer";
    });
}

let boutons = document.querySelectorAll(".btn-panier");
let total = 0;
let nombre = 0;

let panier = document.createElement("div");
panier.id = "panier";

document.body.appendChild(panier);

let titrePanier = document.createElement("h2");
titrePanier.textContent = "Mon Panier";

let listePanier = document.createElement("ul");

let affichageTotal = document.createElement("p");
affichageTotal.textContent = "Total : 0 DT";

let affichageNombre = document.createElement("p");
affichageNombre.textContent = "Articles : 0";

panier.appendChild(titrePanier);
panier.appendChild(listePanier);
panier.appendChild(affichageNombre);
panier.appendChild(affichageTotal);

boutons.forEach(function (bouton) {

    bouton.addEventListener("click", function () {

        let carte = bouton.parentElement;

        let nom = carte.querySelector("h3").textContent;

        let prix = carte.querySelector("p").textContent;

        prix = parseFloat(prix);

        total = total + prix;
        nombre = nombre + 1;

        let produit = document.createElement("li");

        produit.textContent = nom + " - " + prix + " DT ";

        let supprimer = document.createElement("button");

        supprimer.textContent = "Supprimer";

        produit.appendChild(supprimer);

        listePanier.appendChild(produit);

        affichageTotal.textContent = "Total : " + total + " DT";

        affichageNombre.textContent = "Articles : " + nombre;

        supprimer.addEventListener("click", function () {

            total = total - prix;
            nombre = nombre - 1;

            affichageTotal.textContent = "Total : " + total + " DT";

            affichageNombre.textContent = "Articles : " + nombre;

            produit.remove();

        });

    });

});

let formulaire = document.querySelector("form");

if (formulaire && document.getElementById("nom")) {

    formulaire.addEventListener("submit", function (event) {

        event.preventDefault();

        let nom = document.getElementById("nom").value;

        let email = document.getElementById("email").value;

        let telephone = document.getElementById("telephone").value;

        let sujet = document.getElementById("sujet").value;

        let message = document.getElementById("message").value;

        if (nom === "" || email === "" || message === "") {

            alert("Veuillez remplir tous les champs obligatoires !");

        } else {

            alert("Merci " + nom + " ! Votre message a été envoyé.");

            formulaire.reset();

        }

    });

}
