import { Atom, Code2, Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import { Pill } from "./components/LabUi";
import { labs } from "./data";
import {
  AgilityLab,
  BenchmarkLab,
  ClassicalLab,
  DiscoveryLab,
  GuidedLab,
  Overview,
  PqcLab,
} from "./features";

function RoutedApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const routeId =
    location.pathname === "/"
      ? "overview"
      : (location.pathname.match(/^\/labs\/([^/]+)$/)?.[1] ?? "overview");
  const page = labs.some((lab) => lab.id === routeId) ? routeId : "overview";
  const selected = useMemo(() => labs.find((lab) => lab.id === page)!, [page]);
  const [navigationOpen, setNavigationOpen] = useState(false);

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;

    const focusTarget = target.matches("details")
      ? (target.querySelector<HTMLElement>(":scope > summary") ?? target)
      : target;
    if (focusTarget.tabIndex < 0 && !focusTarget.hasAttribute("tabindex")) {
      focusTarget.tabIndex = -1;
    }
    focusTarget.focus({ preventScroll: true });
    target.scrollIntoView?.();
  }, [location.pathname, location.hash]);

  function navigateTo(id: string) {
    navigate(id === "overview" ? "/" : `/labs/${id}`);
    setNavigationOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <aside className={`sidebar ${navigationOpen ? "open" : ""}`}>
        <div className="brand">
          <span>
            <Atom />
          </span>
          <div>
            <strong>
              CRYPTO<span>LAB</span>
            </strong>
            <small>POST-QUANTUM PLAYGROUND</small>
          </div>
          <button
            aria-label="Close navigation"
            onClick={() => setNavigationOpen(false)}
          >
            <X />
          </button>
        </div>
        <nav aria-label="Laboratories">
          <span className="nav-label">LABORATORIES</span>
          {labs.map((lab) => (
            <button
              key={lab.id}
              className={page === lab.id ? "active" : ""}
              onClick={() => navigateTo(lab.id)}
            >
              <lab.icon size={17} />
              <span>
                {lab.name} <small>{lab.kicker}</small>
              </span>{" "}
              <em>
                <span className="sr-only">Lab </span> {lab.number}
              </em>
            </button>
          ))}
        </nav>
        <div className="side-status">
          <div>
            <span />
            <div>
              <strong>Browser provider</strong>
              <small>Web Crypto connected</small>
            </div>
          </div>
          <button>
            <Code2 size={16} /> View repository
          </button>
        </div>
      </aside>
      <main>
        <div className="topbar">
          <button
            aria-label="Open navigation"
            className="menu"
            onClick={() => setNavigationOpen(true)}
          >
            <Menu />
          </button>
          <div className="crumb">
            <span>CRYPTOLAB</span>
            <b>/</b>
            <strong>{selected.name.toUpperCase()}</strong>
          </div>
          <div>
            <Pill>SAFE LAB MODE</Pill>
            <button className="avatar" aria-label="FM user profile">
              FM
            </button>
          </div>
        </div>
        {page === "overview" ? (
          <Overview onNavigate={navigateTo} />
        ) : page === "classical" ? (
          <ClassicalLab />
        ) : page === "pqc" ? (
          <PqcLab />
        ) : page === "benchmark" ? (
          <BenchmarkLab />
        ) : page === "agility" ? (
          <AgilityLab />
        ) : page === "discovery" ? (
          <DiscoveryLab />
        ) : (
          <GuidedLab id={page} />
        )}
        <footer>
          <span>CryptoLab v0.2</span>
          <span>Educational use only · Synthetic data</span>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutedApp />
    </BrowserRouter>
  );
}
