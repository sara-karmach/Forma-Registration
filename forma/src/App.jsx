import { useState } from "react";
import "./App.css";
import { initialForm, diplomeVide, titres } from "./donnees";
import { valider } from "./validation";
import Sidebar from "./components/Sidebar";
import Recap from "./components/Recap";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";

function App() {
  const [etape, setEtape] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [diplomes, setDiplomes] = useState([diplomeVide]);
  const [photo, setPhoto] = useState(null);
  const [cv, setCv] = useState(null);
  const [errorMessages, setErrorMessages] = useState({});
  const [preview, setPreview] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [total, setTotal] = useState(0);

  const setValue = (name, value) => {
    setForm({ ...form, [name]: value });
    setErrorMessages({});
  };

  const changerEtape = (numero) => {
    setEtape(numero);
    setErrorMessages({});
    setPreview(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const erreur = valider(etape, form, diplomes);
    if (erreur) return setErrorMessages({ name: erreur[0], message: erreur[2] });
    if (etape < 4) return changerEtape(etape + 1);
    setTotal(total + 1);
    setIsSubmitted(true);
  };

  const reinitialiser = () => {
    setForm(initialForm);
    setDiplomes([diplomeVide]);
    setPhoto(null);
    setCv(null);
    setIsSubmitted(false);
    changerEtape(1);
  };

  const p = { form, setValue, errorMessages, setErrorMessages };

  return (
    <div className="app">
      <header>
        <h1>Forma</h1>
        <span>Inscriptions ({total})</span>
      </header>
      <main className="card">
        <Sidebar etape={etape} termine={isSubmitted} />
        <section>
          {isSubmitted ? (
            <div>
              <h2>Inscription réussie</h2>
              <p>Bonjour {form.prenom} {form.nom}, votre demande est enregistrée.</p>
              <button className="primary" onClick={reinitialiser}>Nouvelle inscription</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="step">ÉTAPE 0{etape} / 04</div>
              <h2>{titres[etape - 1][0]}</h2>
              <p className="muted">{titres[etape - 1][1]}</p>
              <div className="grid">
                {etape === 1 && <Page1 {...p} photo={photo} setPhoto={setPhoto} />}
                {etape === 2 && <Page2 {...p} />}
                {etape === 3 && <Page3 {...p} cv={cv} setCv={setCv} diplomes={diplomes} setDiplomes={setDiplomes} />}
                {etape === 4 && <Page4 {...p} diplomes={diplomes} />}
              </div>
              {preview && etape < 4 && <Recap form={form} diplomes={diplomes} />}
              <div className="actions">
                {etape > 1 && (
                  <button type="button" className="link" onClick={() => changerEtape(etape - 1)}>← Retour</button>
                )}
                <button type="button" className="link" onClick={reinitialiser}>↺ Réinitialiser</button>
                <button type="button" className="link" onClick={() => setPreview(!preview)}>Prévisualiser</button>
                <button type="submit" className="primary">{etape === 4 ? "S’inscrire" : "Continuer"} →</button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
