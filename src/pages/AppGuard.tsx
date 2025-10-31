import { Route, Routes } from "react-router-dom";
import Login from "./Login";
import Callback from "./Callback";

export default function AppGuard() {
  return (
    <Routes>
      <Route path="/">
        <Route index element={<Login />} />
        <Route path="callback" element={<Callback />} />
      </Route>
    </Routes>
  );
}
