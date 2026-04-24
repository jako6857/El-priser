import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Overview from "./pages/Overview";
import Now from "./pages/Now";
import History from "./pages/History";
import Settings from "./pages/Settings";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import SettingsModal from "./components/SettingsModal";
import useIsDesktop from "./hooks/useIsDesktop";

function App() {
  const isDesktop = useIsDesktop();
  const [showSettings, setShowSettings] = useState(false);

  if (isDesktop) {
    return (
      <div className="desktop-shell">
        <Dashboard openSettings={() => setShowSettings(true)} />

        {showSettings && (
          <SettingsModal close={() => setShowSettings(false)} />
        )}
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="container mobile-container phone-frame">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/now" element={<Now />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;