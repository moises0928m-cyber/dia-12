import React from "react";
import { Routes, Route } from "react-router-dom";
import Main from "./Layout/Main";
import Ajustes from "./pages/Ajustes";
import Mecanico from "./pages/Mecanico";
import Pepito from "./pages/Pepito";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main />}>
          <Route index element={<Pepito />} />
          <Route path="/mecanico" element={<Mecanico />} />
          <Route path="/ajustes" element={<Ajustes />} />
        </Route>
      </Routes>
    </>
  );
}
