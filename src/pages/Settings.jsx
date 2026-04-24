import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

function Settings() {
  const {
    region,
    setRegion,
    includeVAT,
    setIncludeVAT,
  } = useContext(SettingsContext);

  return (
    <div className="page-stack">
      <div className="page-heading">
        <p className="eyebrow">App kontrol</p>
        <h1>Indstillinger</h1>
      </div>

      <section className="settings-card">
        <div className="settings-row">
          <div>
            <h3>Priser inkl. moms</h3>
            <p>Vis priser med 25% moms inkluderet.</p>
          </div>

          <label className="switch" aria-label="Skift moms til eller fra">
            <input
              type="checkbox"
              checked={includeVAT}
              onChange={() => setIncludeVAT(!includeVAT)}
            />
            <span className="switch-slider"></span>
          </label>
        </div>

        <div className="settings-row settings-row-column">
          <div>
            <h3>Vælg region</h3>
            <p>DK1 for Vestdanmark og DK2 for Østdanmark.</p>
          </div>

          <div className="pill-group">
            <button
              className={`pill-button${region === "DK1" ? " is-active" : ""}`}
              onClick={() => setRegion("DK1")}
            >
              Vest (DK1)
            </button>
            <button
              className={`pill-button${region === "DK2" ? " is-active" : ""}`}
              onClick={() => setRegion("DK2")}
            >
              Øst (DK2)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Settings;