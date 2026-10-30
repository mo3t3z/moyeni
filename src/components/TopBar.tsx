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

  return (
    <header className="topbar">
      {back ? (
        <button className="icon-btn" aria-label={t.back} onClick={() => navigate(back)}>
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
