import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // 1. Corregido 'BrowserRouter'
import { Login } from "./componentes/login";
import { Registro } from "./componentes/registro";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Sistema de eventos</h1>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
