import { useEffect, useState, useContext } from "react";
import { fetchPrices } from "../api";
import { SettingsContext } from "../context/SettingsContext";
import { getPriceColor } from "../utils/color";

function Now() {
  const [currentPrice, setCurrentPrice] = useState(null);
  const [min, setMin] = useState(null);
  const [max, setMax] = useState(null);
  const [currentHour, setCurrentHour] = useState(null);

  const { region, includeVAT } = useContext(SettingsContext);

  useEffect(() => {
    async function loadData() {
      const data = await fetchPrices(region);

      let values = data.map(p => p.DKK_per_kWh);

      if (includeVAT) {
        values = values.map(v => v * 1.25);
      }

      const minVal = Math.min(...values);
      const maxVal = Math.max(...values);

      setMin(minVal);
      setMax(maxVal);

      const now = new Date();
      const hourNow = now.getHours();

      const current = data.find(p => {
        const hour = new Date(p.time_start).getHours();
        return hour === hourNow;
      });

      if (current) {
        let price = current.DKK_per_kWh;

        if (includeVAT) price *= 1.25;

        setCurrentPrice(price);
        setCurrentHour(hourNow);
      }
    }

    loadData();
  }, [region, includeVAT]);

  if (currentPrice === null || min === null || max === null || currentHour === null) {
    return <p className="loading-copy">Henter priser...</p>;
  }

  const color = getPriceColor(currentPrice, min, max);
  const nextHour = (currentHour + 1) % 24;
  const hourSlot = `${String(currentHour).padStart(2, "0")}.00 - ${String(nextHour).padStart(2, "0")}.00`;
  const regionLabel = region === "DK1" ? "Vest Danmark" : "Øst Danmark";

  return (
    <section className="now-screen">
      <p className="now-title">ELPRISEN LIGE NU</p>

      <div className="price-dial" style={{ color, borderColor: `${color}55` }}>
        <div className="price-dial-inner" style={{ borderColor: `${color}a0` }}>
          <h2 className="dial-value">{currentPrice.toFixed(3)} KR</h2>
          <p className="dial-unit">PR. KWH</p>
        </div>
      </div>

      <p className="dial-time" style={{ color }}>{hourSlot}</p>

      <div className="now-footnote">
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

export default Now;