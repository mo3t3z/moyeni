import { useEffect } from "react";
import { HashRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { TopBar } from "./components/TopBar";
import { Grades } from "./pages/Grades";
import { Home } from "./pages/Home";
import { About, LegalPage } from "./pages/Legal";
import { Result } from "./pages/Result";
import { Select } from "./pages/Select";
import { AppProvider, useApp } from "./state";
import { buttonClass } from "./ui/components";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  const { t } = useApp();
  return (
    <>
      <TopBar title={t.appName} back="/" />
      <main className="page">
        <p className="notice">{t.notFound}</p>
        <Link className={buttonClass("primary", { block: true })} to="/">
          {t.home}
        </Link>
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      {/* HashRouter: navigation works from local files inside the Android app */}
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/select/:stage" element={<Select />} />
          <Route path="/grades/:stage/:level/:trimester" element={<Grades />} />
          <Route path="/result/:stage/:level/:trimester" element={<Result />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
