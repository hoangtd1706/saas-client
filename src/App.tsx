import { Theme } from "@radix-ui/themes";
import { AnimatePresence } from "framer-motion";
import { BrowserRouter, HashRouter } from "react-router-dom";
import Loading from "./components/Loading";
import ReloadPrompt from "./components/ReloadPrompt";
import { useAppContext } from "./contexts/app.context";
import AppContent from "./pages/AppContent";
import AppGuard from "./pages/AppGuard";

export default function App() {
  const { systemLoading } = useAppContext();
  return (
    <Theme accentColor="grass" radius="large">
      <AnimatePresence>{systemLoading && <Loading />}</AnimatePresence>
      <ReloadPrompt />
      <AppSwitch />
    </Theme>
  );
}

function AppSwitch() {
  const { isAuthentication } = useAppContext();

  return isAuthentication ? (
    <HashRouter>
      <AppContent />
    </HashRouter>
  ) : (
    <BrowserRouter>
      <AppGuard />
    </BrowserRouter>
  );
}
