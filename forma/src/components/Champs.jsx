export function Erreur({ name, errorMessages }) {
  return name === errorMessages.name && <div className="error">{errorMessages.message}</div>;
}

export function Field({ name, label, errorMessages, className = "", children }) {
  return (
    <div className={`field ${className}`}>
      <label>{label}</label>
      {children}
      <Erreur name={name} errorMessages={errorMessages} />
    </div>
  );
}

export function Input({ name, label, form, setValue, errorMessages, type = "text", ...props }) {
  return (
    <Field name={name} label={label} errorMessages={errorMessages}>
      <input type={type} value={form[name]} onChange={(e) => setValue(name, e.target.value)} {...props} />
    </Field>
  );
}

export function Select({ name, label, options, form, setValue, errorMessages }) {
  return (
    <Field name={name} label={label} errorMessages={errorMessages}>
      <select value={form[name]} onChange={(e) => setValue(name, e.target.value)}>
        <option value="">Choisir</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Field>
  );
}

export function Radios({ name, label, options, form, setValue, errorMessages }) {
  return (
    <Field name={name} label={label} errorMessages={errorMessages}>
      <div className="choices">
        {options.map((o) => (
          <label key={o}>
            <input type="radio" name={name} checked={form[name] === o} onChange={() => setValue(name, o)} />
            {o}
          </label>
        ))}
      </div>
    </Field>
  );
}

export function Texte({ name, label, max, form, setValue, errorMessages }) {
  return (
    <Field name={name} label={label} errorMessages={errorMessages}>
      <textarea maxLength={max} value={form[name]} onChange={(e) => setValue(name, e.target.value)} />
      <span className="muted small">{form[name].length} / {max}</span>
    </Field>
  );
}

export function Check({ name, label, form, setValue }) {
  return (
    <label className="check full">
      <input type="checkbox" checked={form[name]} onChange={(e) => setValue(name, e.target.checked)} />
      {label}
    </label>
  );
}

export function Upload({ name, label, info, file, setFile, types, maxMo, errorMessages, setErrorMessages }) {
  const handleFile = (e) => {
    const choisi = e.target.files[0];
    e.target.value = "";
    if (!choisi) return;
    if (!types.includes(choisi.type) || choisi.size > maxMo * 1024 * 1024) {
      setErrorMessages({ name, message: `Fichier refusé (type ou taille, ${maxMo} Mo maximum).` });
      return;
    }
    setFile(choisi);
    setErrorMessages({});
  };

  return (
    <div className="full">
      <label className="upload">
        <span>
          <strong>{label}</strong>
          <span className="muted small">{file ? file.name : info}</span>
        </span>
        <b>Parcourir</b>
        <input type="file" accept={types.join()} onChange={handleFile} />
      </label>
      <Erreur name={name} errorMessages={errorMessages} />
    </div>
  );
}