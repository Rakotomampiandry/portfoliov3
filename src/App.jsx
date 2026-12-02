
import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    useLocation,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./app/navbar/navbar";
import Hero from "./app/pages/page";
import Footer from "./app/footer/footer";
import Projet from "./app/projet/projet";
import Skill from "./app/skil/skil";
import About from "./app/about/about";
import Intro from "./app/components/intro";
import Cursor from "./app/components/CursorFuturiste";
import TousProjet from "./app/components/tousProjet";

function ContenuApplication() {
    const [introTerminee, setIntroTerminee] = useState(false);
    const location = useLocation();

    useEffect(() => {
        AOS.init({
            duration: 3000,
            once: true,
            easing: "ease-in-out",
            offset: 100,
            delay: 0,
        });

        AOS.refresh();
    }, []);

    useEffect(() => {
        AOS.refresh();
    }, [location.pathname]);

    return (
        <>
            {/* Page d'ouverture */}
            <AnimatePresence>
                {!introTerminee && (
                    <Intro
                        key="intro"
                        onComplete={() => setIntroTerminee(true)}
                    />
                )}
            </AnimatePresence>

            {/* Portfolio */}
            <div
                className={`min-h-screen flex flex-col transition-opacity duration-1000 ${
                    introTerminee
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                }`}
            >
                 <Cursor />
                <main className="flex-1">
                    <Routes>
                        {/* Page d'accueil */}
                        <Route
                            path="/"
                            element={
                                <>
                                    <Navbar />
                                    <Hero />
                                    <About />
                                    <Skill />
                                    <Projet />
                                    <Footer />
                                </>
                            }
                        />

                        {/* Tous les projets */}
                        <Route
                            path="/tous-projets"
                            element={<TousProjet />}
                        />
                    </Routes>
                </main>
            </div>
        </>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <ContenuApplication />
        </BrowserRouter>
    );
}