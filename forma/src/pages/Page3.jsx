import { Input, Select, Radios, Texte, Upload, Field, Erreur } from "../components/Champs";
import { villes, diplomeVide } from "../donnees";

const colonnes = [["diplome", "Diplôme"], ["etablissement", "Établissement"], ["annee", "Année"]];

export default function Page3({ cv, setCv, diplomes, setDiplomes, ...p }) {
  const { form, setValue, errorMessages, setErrorMessages } = p;

  const changerLangage = (l) =>
    setValue("langages", form.langages.includes(l)
      ? form.langages.filter((x) => x !== l)
      : [...form.langages, l]);

  const changerDiplome = (index, champ, valeur) => {
    setDiplomes(diplomes.map((d, i) => (i === index ? { ...d, [champ]: valeur } : d)));
    setErrorMessages({});
  };

  return (
    <>
      <Select name="niveauEtudes" label="Niveau d’études" options={["Bac", "Bac+2", "Bac+3", "Bac+5"]} {...p} />
      <Select name="formation" label="Formation" options={["Développement Web", "Développement Mobile", "Réseaux", "Design"]} {...p} />
      <Select name="specialite" label="Spécialité" options={["Front-end", "Back-end", "Full-stack"]} {...p} />
      <Radios name="mode" label="Mode" options={["Présentiel", "Distanciel", "Hybride"]} {...p} />
      <Select name="centre" label="Centre" options={villes} {...p} />
      <Radios name="ordinateur" label="Ordinateur disponible ?" options={["Oui", "Non"]} {...p} />
      <Radios name="internet" label="Connexion Internet ?" options={["Oui", "Non"]} {...p} />
      <Field name="langages" label="Langages maîtrisés (2 minimum)" className="full" errorMessages={errorMessages}>
        <div className="choices">
          {["HTML", "CSS", "JavaScript", "Python", "Java", "PHP"].map((l) => (
            <label key={l}>
              <input type="checkbox" checked={form.langages.includes(l)} onChange={() => changerLangage(l)} />
              {l}
            </label>
          ))}
        </div>
      </Field>
      <Input name="niveau" label={`Niveau en programmation · ${form.niveau}/10`} type="range" min="0" max="10" {...p} />
      <Input name="experience" label="Années d’expérience" type="number" min="0" {...p} />
      <Input name="dateDebut" label="Date de début" type="date" {...p} />
      <Input name="horaire" label="Horaire (08h – 18h)" type="time" {...p} />
      <Input name="couleur" label="Couleur préférée" type="color" {...p} />
      <Texte name="motivations" label="Motivations" max={500} {...p} />
      <Upload name="cv" label="CV (facultatif)" info="PDF · 5 Mo maximum"
        file={cv} setFile={setCv} types={["application/pdf"]} maxMo={5} {...p} />

      <div className="full">
        {diplomes.map((d, i) => (
          <div className="diplome" key={i}>
            {colonnes.map(([champ, label]) => (
              <div className="field" key={champ}>
                <label>{label}</label>
                <input value={d[champ]} onChange={(e) => changerDiplome(i, champ, e.target.value)} />
              </div>
            ))}
            <button type="button" className="link" disabled={diplomes.length === 1}
              onClick={() => setDiplomes(diplomes.filter((_, j) => j !== i))}>🗑</button>
          </div>
        ))}
        <Erreur name="diplomes" errorMessages={errorMessages} />
        <button type="button" className="link" onClick={() => setDiplomes([...diplomes, diplomeVide])}>
          + Ajouter un diplôme
        </button>
      </div>
    </>
  );
}
