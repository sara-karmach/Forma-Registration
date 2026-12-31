import { etapes } from "../donnees";

export default function Sidebar({ etape, termine }) {
  return (
    <aside>
      <div className="eyebrow">ESPACE CANDIDAT</div>
      <div className="title">Inscription en ligne</div>
      <ol>
        {etapes.map((nom, i) => {
          const fait = termine || i + 1 < etape;
          return (
            <li key={nom} className={fait || i + 1 === etape ? "active" : ""}>
              <span>{fait ? "✓" : i + 1}</span>
              {nom}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
