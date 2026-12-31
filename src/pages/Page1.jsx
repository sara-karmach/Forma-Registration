import { Input, Select, Radios, Texte, Upload } from "../components/Champs";
import { villes } from "../donnees";

function calculerAge(date) {
  const n = new Date(date), t = new Date();
  const pasEncore = t.getMonth() < n.getMonth() || (t.getMonth() === n.getMonth() && t.getDate() < n.getDate());
  return t.getFullYear() - n.getFullYear() - (pasEncore ? 1 : 0);
}

export default function Page1({ photo, setPhoto, ...p }) {
  const { form } = p;
  const age = form.dateNaissance ? ` · ${calculerAge(form.dateNaissance)} ans` : "";

  return (
    <>
      <Input name="prenom" label="Prénom" {...p} />
      <Input name="nom" label="Nom" {...p} />
      <div className="muted small full">Nom complet · {form.prenom} {form.nom}</div>
      <Input name="email" label="Adresse email" type="email" {...p} />
      <Input name="telephone" label="Téléphone" type="tel" {...p} />
      <Input name="dateNaissance" label={`Date de naissance${age}`} type="date" {...p} />
      <Radios name="genre" label="Genre" options={["Homme", "Femme"]} {...p} />
      <Select name="ville" label="Ville" options={villes} {...p} />
      <Texte name="adresse" label="Adresse (facultatif)" max={200} {...p} />
      <Upload name="photo" label="Photo de profil (facultatif)" info="JPG ou PNG · 2 Mo maximum"
        file={photo} setFile={setPhoto} types={["image/jpeg", "image/png"]} maxMo={2} {...p} />
    </>
  );
}
