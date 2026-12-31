export function valider(etape, f, diplomes) {
  const aujourdhui = new Date().toLocaleDateString("en-CA");
  const regles = {
    1: [
      ["prenom", f.prenom.trim(), "Entrez votre prénom."],
      ["nom", f.nom.trim(), "Entrez votre nom."],
      ["email", /^\S+@\S+\.\S+$/.test(f.email), "Adresse email invalide."],
      ["telephone", /^0[5-7]\d{8}$/.test(f.telephone), "10 chiffres : 05, 06 ou 07."],
      ["dateNaissance", f.dateNaissance && f.dateNaissance <= aujourdhui, "Date invalide."],
      ["genre", f.genre, "Choisissez votre genre."],
      ["ville", f.ville, "Choisissez votre ville."],
    ],
    2: [
      ["identifiant", f.identifiant.trim().length >= 4, "4 caractères minimum."],
      ["password", f.password.length >= 8, "8 caractères minimum."],
      ["confirmation", f.confirmation === f.password, "Les mots de passe sont différents."],
    ],
    3: [
      ...["niveauEtudes", "formation", "specialite", "mode", "centre", "ordinateur", "internet"]
        .map((n) => [n, f[n], "Ce champ est obligatoire."]),
      ["langages", f.langages.length >= 2, "Choisissez au moins 2 langages."],
      ["experience", f.experience !== "" && f.experience >= 0, "Entrez un nombre positif."],
      ["dateDebut", f.dateDebut >= aujourdhui, "Choisissez une date à venir."],
      ["horaire", f.horaire >= "08:00" && f.horaire <= "18:00", "Entre 08h et 18h."],
      ["motivations", f.motivations.trim(), "Écrivez vos motivations."],
      ["diplomes", diplomes.every((d) => d.diplome && d.etablissement && d.annee), "Complétez chaque diplôme."],
    ],
    4: [["conditions", f.conditions, "Vous devez accepter les conditions."]],
  };
  return regles[etape].find((regle) => !regle[1]);
}
