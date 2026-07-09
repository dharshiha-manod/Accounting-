import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { PermissionsProvider } from "./context/PermissionsContext";
import Sidebar from "./components/Sidebar";
import TopHeader from "./components/TopHeader";
import Accounting from "./pages/Accounting";
import "./App.css";

// ─── App Layout ───────────────────────────────────────────────────────────
function AppLayout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <TopHeader businessName="Manodtechnologies" />
      <main style={{
        marginLeft: "260px",
        marginTop: "60px",
        flex: 1,
        minHeight: "calc(100vh - 60px)",
        maxHeight: "calc(100vh - 60px)",
        overflowY: "auto",
        overflowX: "hidden",
        background: "var(--manod-page-bg, #f0f4f1)",
        padding: "24px 28px",
        transition: "background 0.3s ease",
        display: "flex",
        flexDirection: "column",
      }}>
        <Routes>
          <Route path="/" element={<Navigate to="/accounting" replace />} />
          <Route path="/accounting" element={<Accounting />} />
        </Routes>
      </main>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────
function App() {
  return (
    <PermissionsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<AppLayout />} />
        </Routes>
      </BrowserRouter>
    </PermissionsProvider>
  );
}

export default App;