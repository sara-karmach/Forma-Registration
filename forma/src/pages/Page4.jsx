import { Check, Erreur } from "../components/Champs";
import Recap from "../components/Recap";

export default function Page4({ diplomes, ...p }) {
  return (
    <>
      <Recap form={p.form} diplomes={diplomes} />
      <Check name="conditions" label="J’accepte les conditions d’utilisation" {...p} />
      <Check name="actualites" label="Je souhaite recevoir les actualités par email" {...p} />
      <div className="full">
        <Erreur name="conditions" errorMessages={p.errorMessages} />
      </div>
    </>
  );
}
