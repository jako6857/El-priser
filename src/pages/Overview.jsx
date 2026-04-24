import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { fetchPrices } from "../api";
import { SettingsContext } from "../context/SettingsContext";
import { getPriceColor } from "../utils/color";

function Overview({ onOpenSettings }) {
  const [prices, setPrices] = useState([]);

  const { region, includeVAT } = useContext(SettingsContext);

  useEffect(() => {
    async function loadData() {
      const data = await fetchPrices(region);

      const updated = data.map((p) => {
        let price = p.DKK_per_kWh;

        if (includeVAT) {
          price *= 1.25;
        }

        return {
          ...p,
          price,
        };
      });

      setPrices(updated);
    }

    loadData();
  }, [region, includeVAT]);

  if (!prices.length) {
    return <p className="loading-copy">Henter priser...</p>;
  }

  const values = prices.map((p) => p.price);
  const minPrice = Math.min(...values);
  const maxPrice = Math.max(...values);

  const sortedByHour = [...prices].sort(
    (a, b) => new Date(a.time_start) - new Date(b.time_start)
  );
  const nowHour = new Date().getHours();

  const nextHours = [
    ...sortedByHour.filter((p) => new Date(p.time_start).getHours() >= nowHour),
    ...sortedByHour.filter((p) => new Date(p.time_start).getHours() < nowHour),
  ].slice(0, 8);

  const minColor = getPriceColor(minPrice, minPrice, maxPrice);
  const maxColor = getPriceColor(maxPrice, minPrice, maxPrice);
  const regionLabel = region === "DK1" ? "Vest Danmark" : "Øst Danmark";

  return (
    <section className="overview-screen">
      <div className="overview-toolbar">
        {onOpenSettings ? (
          <button
            type="button"
            className="overview-settings-button"
            onClick={onOpenSettings}
            aria-label="Indstillinger"
          >
            <i className="fas fa-gear"></i>
          </button>
        ) : (
          <Link to="/settings" className="overview-settings" aria-label="Indstillinger">
            <i className="fas fa-gear"></i>
          </Link>
        )}
      </div>

      <h1 className="overview-title">OVERSIGT</h1>

      <div className="overview-dials">
        <article className="mini-dial-wrap">
          <div className="mini-dial" style={{ color: minColor, borderColor: `${minColor}55` }}>
            <div className="mini-dial-inner" style={{ borderColor: `${minColor}99` }}>
              <div className="mini-dial-text">
                <p className="mini-dial-value">{minPrice.toFixed(3)} KR</p>
                <p className="mini-dial-unit">PR. KWH</p>
              </div>
            </div>
          </div>
          <p className="mini-dial-label">LAVESTE PRIS</p>
        </article>

        <article className="mini-dial-wrap">
          <div className="mini-dial" style={{ color: maxColor, borderColor: `${maxColor}55` }}>
            <div className="mini-dial-inner" style={{ borderColor: `${maxColor}99` }}>
              <div className="mini-dial-text">
                <p className="mini-dial-value">{maxPrice.toFixed(3)} KR</p>
                <p className="mini-dial-unit">PR. KWH</p>
              </div>
            </div>
          </div>
          <p className="mini-dial-label">HØJESTE PRIS</p>
        </article>
      </div>

      <div className="overview-list">
        {nextHours.map((item, index) => {
          const hour = new Date(item.time_start).getHours();
          const color = getPriceColor(item.price, minPrice, maxPrice);

          return (
            <article key={index} className="overview-row">
              <span className="overview-time">kl. {String(hour).padStart(2, "0")}.00</span>
              <span className="overview-price" style={{ color }}>
                {item.price.toFixed(3)} kr
              </span>
            </article>
          );
        })}
      </div>

      <div className="overview-footnote">
        <p>
          Priserne er <span>{includeVAT ? "inkl. moms" : "ex. moms"}</span> og afgifter
        </p>
        <p>
          Du vises lige nu priserne for <span>{regionLabel}</span>
        </p>
      </div>
    </section>
  );
}

export default Overview;