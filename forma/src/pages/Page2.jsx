import { Input, Check } from "../components/Champs";

export default function Page2(p) {
  const type = p.form.voir ? "text" : "password";

  return (
    <>
      <Input name="identifiant" label="Identifiant" {...p} />
      <p className="muted">Utilisez un mot de passe fictif.</p>
      <Input name="password" label="Mot de passe" {...p} type={type} />
      <Input name="confirmation" label="Confirmation" {...p} type={type} />
      <Check name="voir" label="Afficher les mots de passe" {...p} />
    </>
  );
}
