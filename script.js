// Calcul des intérêts simples : I = C × t × n   (t = taux annuel, n = durée en années)
// Capital final = C + I

const formulaire = document.getElementById("formulaire");
const erreur = document.getElementById("erreur");
const resultat = document.getElementById("resultat");

// Affiche un nombre avec 2 décimales et l'unité DT (dinar tunisien)
function formater(nombre) {
  return nombre.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " DT";
}

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const capital = parseFloat(document.getElementById("capital").value);
  const taux = parseFloat(document.getElementById("taux").value);
  const duree = parseFloat(document.getElementById("duree").value);
  const unite = document.getElementById("unite").value;

  // ----- Vérification des données -----
  if (isNaN(capital) || isNaN(taux) || isNaN(duree)) {
    montrerErreur("Veuillez remplir le capital, le taux et la durée.");
    return;
  }
  if (capital <= 0 || taux < 0 || duree <= 0) {
    montrerErreur("Le capital et la durée doivent être positifs, et le taux ne peut pas être négatif.");
    return;
  }
  erreur.textContent = "";

  // ----- Calcul -----
  const annees = (unite === "mois") ? duree / 12 : duree;   // on convertit tout en années
  const interets = capital * (taux / 100) * annees;
  const total = capital + interets;

  document.getElementById("interets").textContent = formater(interets);
  document.getElementById("total").textContent = formater(total);
  document.getElementById("formule").textContent =
    "Intérêts = " + formater(capital) + " × " + taux + " % × " +
    annees.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " an(s)";

  remplirTableau(capital, taux, annees);

  // ----- Message de remerciement personnalisé -----
  const prenom = nom !== "" ? nom : "cher client";
  document.getElementById("merci").textContent =
    "🌸 Merci " + prenom + " pour votre confiance ! Votre épargne grandit avec nous, " +
    "et nous sommes fiers de vous accompagner. À très bientôt ! 🌸";

  resultat.classList.remove("cache");
  resultat.scrollIntoView({ behavior: "smooth" });
});

function montrerErreur(message) {
  erreur.textContent = message;
  resultat.classList.add("cache");
}

// Tableau année par année (la dernière ligne peut être une année partielle)
function remplirTableau(capital, taux, annees) {
  const corps = document.getElementById("corps");
  corps.innerHTML = "";

  const nbLignes = Math.min(Math.ceil(annees), 50);   // limite à 50 lignes
  let cumul = 0;

  for (let a = 1; a <= nbLignes; a++) {
    const dureeLigne = (a <= annees) ? 1 : annees - (a - 1);
    const interetLigne = capital * (taux / 100) * dureeLigne;
    cumul += interetLigne;

    const libelle = (dureeLigne === 1) ? "Année " + a : "Année " + a + " (partielle)";
    const tr = document.createElement("tr");
    [libelle, formater(interetLigne), formater(cumul), formater(capital + cumul)].forEach(function (texte) {
      const td = document.createElement("td");
      td.textContent = texte;
      tr.appendChild(td);
    });
    corps.appendChild(tr);
  }
}
