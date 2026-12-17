/* ==============================================================
1. Exercice 1
Une salle propose des billets à tarif normal et à tarif réduit.
Tu dois programmer le calcul de ses recettes.
Billet normal : 12 € --- Billet réduit : 8 €
Billets normaux vendus : 35 --- Billets réduits vendus : 18
============================================================== */
/* ------------------------------------------------------
1. Déclare les quatre variables correspondant aux données ci-dessus, en choisissant entre let et const.
2. Calcule le montant total des billets normaux vendus.
3. Calcule le montant total des billets réduits vendus.
4. Calcule la recette totale de la séance.
5. Calcule le nombre total de spectateurs.
6. Affiche la recette totale et le nombre de spectateurs dans la console.
------------------------------------------------------ */

// 1. Déclaration des variables

const billetNormal = 12
const billetReduit = 8
let billetNormalVendu = 35
let billetReduitVendu = 18

// 2. Calcul des recettes

let recetteBilletNormal = billetNormal * billetNormalVendu
let recetteBilletReduit = billetReduit * billetReduitVendu
let recetteTotal = recetteBilletNormal + recetteBilletReduit

// 3. Calcul du nombre de spectateur

let nombreSpectateur = billetNormalVendu + billetReduitVendu

// 4. Affichage des résultats

console.log(recetteTotal)
console.log(nombreSpectateur)

/* ==============================================================
1. Exercice 2
Le cinéma a encaissé 564 € pour 53 spectateurs.
============================================================== */
/* ------------------------------------------------------
1. Calcul La recette moyenne par spectateur.
2. Calcul Le nombre de groupes complets de 4 personnes parmi les 53 spectateurs.
3. Calcul Le nombre de spectateurs restants après avoir constitué ces groupes.
------------------------------------------------------ */

const recette = 564;
const spectateur = 53;

// 1. Recette moyenne par spectateur

const recetteMoyenneParSpectateur = recette / spectateur;
console.log(`La recette moyenne par spectateur est : ${recetteMoyenneParSpectateur}`);

// 2. Nombre de groupe de 4

const nombreDeGroupesDe4 = (spectateur / 4) | 0;
console.log(`Le nombre de groupe de 4 est : ${nombreDeGroupesDe4}`);

// 3. Nombre de personne sans groupe de 4

const spectateurIndividuel = spectateur % 4;
console.log(`Le nombre de spectateur en dehors des groupe est : ${spectateurIndividuel}`);

/* ==============================================================
1. Exercice 3
Ton cinéma vient de recevoir une livraison de pots de popcorn.
Tu dois développer un petit programme JavaScript permettant d'organiser leur stockage dans des cartons.
Capacité d'un carton : 12
Pots de popcorns livrés : 147
============================================================== */
/* ------------------------------------------------------
1. Le nombre de cartons entièrement remplis.
2. Le nombre de pots restants après avoir rempli ces cartons.
3. Le nombre total de cartons nécessaires pour transporter tous les pots, y compris les cartons incomplets.
4. Le nombre d'emplacements vides dans le dernier carton utilisé.
------------------------------------------------------ */

const boxCapacity = 12;
const popcornTubsDelivered = 147;

// 1. Nombre de carton remplis

const numberOfFilledBoxes = Math.floor(popcornTubsDelivered / boxCapacity);
console.log(`Nombre de cartons remplis : ${numberOfFilledBoxes}`);

// 2. Pots restants

const remainingPots = popcornTubsDelivered % boxCapacity;
console.log(`Nombre de pots restants : ${remainingPots}`);

// 3. Nombre total de cartons nécessaires

const requiredBoxes=s = Math.ceil(popcornTubsDelivered / boxCapacity);
console.log(`Nombre de cartons nécessaires : ${requiredBoxes}`);

// 4. Emplacements restant dernier carton

const emptySlotsLastBox = boxCapacity - remainingPots;
console.log(`Emplacement libre du dernier carton : ${emptySlotsLastBox}`);
