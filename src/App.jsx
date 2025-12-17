import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Project from "./pages/Project";
import CRM from "./pages/CRM";
import EcommerceProcurement from "./pages/EcommerceProcurement"; // 👈 import
import RTI_GRM_Policy from "./pages/RTI_GRM_Policy";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="project" element={<Project />} />
          <Route path="crm" element={<CRM />} />
          {/* 👇 ye line add karo */}
          <Route path="products/:category" element={<EcommerceProcurement />} />
          <Route path="RTI_GRM_Policy" element={<RTI_GRM_Policy />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
