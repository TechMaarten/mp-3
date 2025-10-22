// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header.tsx";
import Nav from "./components/Nav.tsx";
import Footer from "./components/Footer.tsx";
import Home from "./pages/Home.tsx";
import Education from "./pages/Education.tsx";
import CSL from "./pages/CSL.tsx";
import Experience from "./pages/Experience.tsx";
import Projects from "./pages/Projects.tsx";
import Leadership from "./pages/Leadership.tsx";
import "./styles/styles.css";

export default function App() {
    return (
        <Router>
            <div id="responsivehome">
                <Header />
                <div id="close">
                    <Nav />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/education" element={<Education />} />
                            <Route path="/csl" element={<CSL />} />
                            <Route path="/experience" element={<Experience />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="/leadership" element={<Leadership />} />
                        </Routes>
                    </main>
                </div>
                <Footer />
            </div>
        </Router>
    );
}
