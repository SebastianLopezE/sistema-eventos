import "./login.css";
import React from "react";
import { Link } from "react-router-dom";

export function Login() {
  return (
    <div className="contenedor-login">
      <div className="tarjeta-login">
        <h1>Iniciar Sesión</h1>
        <p className="subtitulo">Ingresa tus datos para acceder a tu cuenta</p>

        <form>
          {/* CAMPO DE EMAIL */}
          <div className="grupo-formulario">
            <label>Correo electrónico</label>
            <div className="contenedor-input">
              <span className="icono-input">✉️</span>
              <input type="email" placeholder="ejemplo@correo.com" required />
            </div>
          </div>

          {/* CAMPO DE CONTRASEÑA */}
          <div className="grupo-formulario">
            <div className="fila-etiqueta">
              <label>Contraseña</label>
            </div>
            <div className="contenedor-input">
              <span className="icono-input">🔒</span>
              <input type="password" placeholder="••••••••" required />
              <button type="button" className="alternar-contrasena">
                👁️
              </button>
            </div>
          </div>

          {/* BOTÓN DE INGRESAR */}
          <button type="submit" className="boton-enviar">
            Ingresar
          </button>
        </form>

        <p className="texto-registro">
          {/* ¿No tienes una cuenta? <a href="/registro">Regístrate</a> */}
          <Link to="/registro">¿No tienes una cuenta? Regístrate</Link>
        </p>
      </div>
    </div>
  );
}
