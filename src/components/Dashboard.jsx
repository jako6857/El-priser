import Overview from "../pages/Overview";
import Now from "../pages/Now";
import History from "../pages/History";

function Dashboard({ openSettings }) {
  return (
    <div className="dashboard-layout">
      <header className="dashboard-topbar">
        <div>
          <p className="eyebrow">Elprisen nu</p>
          <h1>Dashboard</h1>
        </div>
        <button className="button-ghost" onClick={openSettings}>
          <i className="fas fa-gear"></i>
          Indstillinger
        </button>
      </header>

      <div className="desktop-grid">
        <section className="panel">
          <Overview onOpenSettings={openSettings} />
        </section>
        <section className="panel">
          <Now />
        </section>
        <section className="panel panel-history">
          <History />
        </section>
      </div>
    </div>
  );
}

export default Dashboard;