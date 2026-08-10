import React from "react";
import "./registro.css";

export function Registro() {
  return (
    <div className="contenedor-registro">
      <div className="tarjeta-registro">
        <h2>Crear Cuenta</h2>
        <p className="subtitulo">
          Ingresa tus datos para registrarte en la plataforma
        </p>
        <form>
          <div className="grupo-formulario">
            <label>Nombre completo</label>
            <div className="contenedor-input">
              <span className="icono-input">👤</span>
              <input type="text" placeholder="Tu nombre completo" required />
            </div>
          </div>
          <div className="grupo-formulario">
            <label>Correo electrónico</label>
            <div className="contenedor-input">
              <span className="icono-input">✉️</span>
              <input type="email" placeholder="ejemplo@correo.com" required />
            </div>
          </div>
          <div className="grupo-formulario">
            <div className="fila-etiqueta">
              <label>Contraseña</label>
            </div>
            <div className="contenedor-input">
              <span className="icono-input">🔑</span>
              <input type="password" placeholder="••••••••" required />
            </div>
          </div>
          <button type="submit" className="boton-enviar">
            Crear cuenta
          </button>
        </form>
        <p className="texto-registro">
          ¿Ya tienes una cuenta? <a href="/login">Inicia sesión</a>
        </p>
      </div>
    </div>
  );
}
