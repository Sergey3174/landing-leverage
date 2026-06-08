import "./App.css";
import First from "./pages/first.jsx";
import TextPage from "./pages/TextPage.jsx";
import TablePage from "./pages/TablePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./components/LanguageContext.jsx";
import CategoriesPage from "./pages/CategoriesPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";

function App() {
  return (
    <LanguageProvider>
      <Router basename="/">
        <Routes>
          <Route path="/" element={<First />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/text-page" element={<TextPage />} />
          <Route path="/table-page" element={<TablePage />} />
          <Route path="/categories-page" element={<CategoriesPage />} />
          <Route path="/project/:id" element={<ProjectPage />} />
          <Route path="*" element={<First />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
