function verifierRdv() {
  const dateRdv = new Date(document.getElementById("dateRdv").value);
  const aujourdHui = new Date();

  const diffTime = dateRdv - aujourdHui;
  const diffJours = diffTime / (1000 * 60 * 60 * 24);

  if (diffJours >= 4) {
    document.getElementById("message").innerHTML =
      "✅ Modification / annulation gratuite.";
  } else if (diffJours > 0) {
    document.getElementById("message").innerHTML =
      "⚠️ Paiement obligatoire de 50% pour modifier ou annuler.";
  } else {
    document.getElementById("message").innerHTML =
      "❌ Action impossible le jour même.";
  }
}
// Fonction appelée quand on clique sur "Confirmer"
function reserverRdv(e) {
    e.preventDefault(); // Empêche le formulaire de recharger la page

    // Récupération des valeurs
    let nom = document.getElementById("nom").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let heure = document.getElementById("heure").value;

    // Récupération des rendez-vous existants dans localStorage
    let rdvs = JSON.parse(localStorage.getItem("rendezvous")) || [];

    // Vérifier si le créneau est déjà pris
    let existe = rdvs.some(r => r.date === date && r.heure === heure);
    if (existe) {
        alert("❌ Ce créneau est déjà réservé !");
        return;
    }

    // Ajouter le nouveau rendez-vous
    rdvs.push({ nom, service, date, heure });
    localStorage.setItem("rendezvous", JSON.stringify(rdvs));

    alert("✅ Rendez-vous confirmé !");

    // Réinitialiser le formulaire
    e.target.reset();

    // Mettre à jour automatiquement le planning gérante si ouvert
    if (typeof afficherPlanningGerante === "function") {
        afficherPlanningGerante();
    }
}