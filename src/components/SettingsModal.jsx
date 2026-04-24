import Settings from "../pages/Settings";

function SettingsModal({ close }) {
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal-content" onClick={(event) => event.stopPropagation()}>
        <button className="icon-button" onClick={close} aria-label="Luk indstillinger">
          <i className="fas fa-xmark"></i>
        </button>
        <Settings />
      </div>
    </div>
  );
}

export default SettingsModal;