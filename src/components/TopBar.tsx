import { useNavigate } from "react-router-dom";
import { useApp } from "../state";
import { Icon } from "../ui/Icon";

export function LangButton() {
  const { state, dispatch } = useApp();
  const other = state.lang === "ar" ? "fr" : "ar";
  return (
    <button className="lang-btn" onClick={() => dispatch({ type: "lang", lang: other })}>
      {other === "fr" ? "Fr" : "ع"}
    </button>
  );
}

export function TopBar({ title, back }: { title: string; back?: string }) {
  const { t } = useApp();
  const navigate = useNavigate();
  // Back follows the path the user took. When this screen is the first entry of the
  // app's history (opened directly), `back` replaces it so Back never loops.
  const goBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate(back!, { replace: true });
  };

  return (
    <header className="topbar">
      {back ? (
        <button className="icon-btn" aria-label={t.back} onClick={goBack}>
          <Icon name="back" flip />
        </button>
      ) : (
        <span className="icon-btn-spacer" />
      )}
      <h1 className="topbar-title">{title}</h1>
      {/* the language switch lives on the home screen only; the spacer keeps the title centred */}
      <span className="icon-btn-spacer" />
    </header>
  );
}

export function StorageNotice() {
  const { storageOk, t } = useApp();
  return storageOk ? null : <p className="notice">{t.noStorage}</p>;
}
