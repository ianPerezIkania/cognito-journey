import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, newPasswordChallenge } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await login(username, password);

    if (result.type === "NEW_PASSWORD_REQUIRED") {
      navigate("/new-password");
    } else if (result.type === "SUCCESS") {
      navigate("/home");
    }
  };

  return (
    <div className="container">
      <h2>Iniciar sesión</h2>

      <form onSubmit={handleSubmit}>
        <label>Correo electrónico</label>
        <input
          type="email"
          placeholder="correo@ejemplo.com"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Contraseña</label>
        <input
          type="password"
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Entrar</button>
      </form>

      <button
        style={{ marginTop: "12px", background: "gray" }}
        onClick={() => navigate("/forgot-password")}
      >
        ¿Olvidaste tu contraseña?
      </button>
    </div>
  );
};
