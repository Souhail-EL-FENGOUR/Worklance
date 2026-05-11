import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Proofs from "./pages/Proofs";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Milestones from "./pages/Milestones";
import Invoices from "./pages/Invoices";
import Payments from "./pages/Payments";
import Files from "./pages/Files";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/milestones" element={<Milestones />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/proofs" element={<Proofs />} />
          <Route path="/files" element={<Files />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;