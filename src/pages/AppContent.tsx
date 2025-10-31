import { Route, Routes, useLocation } from "react-router-dom";
import MainLayout from "../Layouts/Main.layout";
import Home from "./Home";
import Content from "./Content";
import { AnimatePresence } from "framer-motion";
import PageAnimation from "../components/PageAnimation";

export default function AppContent() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <PageAnimation>
                <Home />
              </PageAnimation>
            }
          />
          <Route
            path="/:id/"
            element={
              <PageAnimation>
                <Content />
              </PageAnimation>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
