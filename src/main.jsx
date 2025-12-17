import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Cart from "./pages/Cart";   // ✅ Case fixed
import Checkout from "./pages/Checkout";
import Support from "./pages/Support"; // ✅ Case fixed
import About from "./pages/About"; 
import Project from "./pages/Project";
import TechnologyConsulting from "./pages/TechnologyConsulting"; 
import SoftwareProductEngineering from "./pages/SoftwareProductEngineering";
import EmbeddedIoT from "./pages/EmbeddedIoT";
import CloudSolutions from "./pages/CloudSolutions";
import IntelligentPlatforms from "./pages/IntelligentPlatforms";
import ImmersiveTech from "./pages/ImmersiveTech";
import DataAnalytics from "./pages/DataAnalytics";
import AIConsulting from "./pages/AIConsulting";
import SecurityQuality from "./pages/SecurityQuality";
import Contact from "./pages/Contact.jsx";
import EcommerceProcurement from "./pages/EcommerceProcurement";
import RTI_GRM_Policy from "./pages/RTI_GRM_Policy";

import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/EcommerceProcurement" element={<EcommerceProcurement/>} />

          {/* What We Do routes */}
          <Route path="what-we-do/technology-consulting" element={<TechnologyConsulting />} />
          <Route path="what-we-do/software-product-engineering" element={<SoftwareProductEngineering />} />
          <Route path="what-we-do/embedded-iot" element={<EmbeddedIoT />} />
          <Route path="what-we-do/cloud-solutions" element={<CloudSolutions />} />
          <Route path="what-we-do/intelligent-platforms" element={<IntelligentPlatforms />} />
          <Route path="what-we-do/immersive-tech" element={<ImmersiveTech />} />
          <Route path="what-we-do/data-analytics" element={<DataAnalytics />} />
          <Route path="what-we-do/ai-consulting" element={<AIConsulting />} />
          <Route path="what-we-do/security-quality" element={<SecurityQuality />} />

          {/* Other routes */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/support" element={<Support />} />
          <Route path="/RTI_GRM_Policy" element={<RTI_GRM_Policy />} />
          
          <Route path="/contact" element={<Contact />} />
          

        </Route>
      </Routes>
    </BrowserRouter>
  </Provider>
);
