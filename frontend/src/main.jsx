import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginSergio from "./pantallas/LoginSergio";
import RegistroSergio from "./pantallas/RegistroSergio";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginSergio/>}/>
      <Route path="/registro" element={<RegistroSergio/>}/>
    </Routes>
  </BrowserRouter>
);
