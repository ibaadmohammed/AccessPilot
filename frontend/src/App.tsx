
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        {/* Pages we'll build in upcoming steps */}
        <Route path="/websites" element={<Placeholder title="My Websites" />} />
        <Route path="/scanner" element={<Placeholder title="Website Scanner" />} />
        <Route path="/history" element={<Placeholder title="Scan History" />} />
        <Route path="/reports" element={<Placeholder title="Reports" />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#090b0a] text-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-zinc-500">
          This section is coming soon.
        </p>
      </div>
    </div>
  );
}

export default App;
