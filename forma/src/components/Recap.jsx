export default function Recap({ form, diplomes }) {
  const lignes = [
    form.email, form.telephone, form.dateNaissance, form.genre, form.ville, form.adresse,
    form.identifiant, form.niveauEtudes, form.formation, form.specialite, form.mode, form.centre,
    form.ordinateur && `Ordinateur • ${form.ordinateur}`,
    form.internet && `Internet • ${form.internet}`,
    form.langages.join(", "),
    `Niveau ${form.niveau}/10 · ${form.experience || 0} an(s) d’expérience`,
    form.dateDebut, form.horaire, form.couleur, form.motivations,
    ...diplomes.map((d) => [d.diplome, d.etablissement, d.annee].filter(Boolean).join(" · ")),
    `Actualités ${form.actualites ? "activées" : "désactivées"}`,
  ];

  return (
    <div className="preview full">
      <h3>{form.prenom} {form.nom}</h3>
      {lignes.map((ligne, i) => ligne && <div key={i}>{ligne}</div>)}
    </div>
  );
}