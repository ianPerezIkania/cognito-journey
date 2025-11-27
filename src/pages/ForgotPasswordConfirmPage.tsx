import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export const ForgotPasswordConfirmPage = () => {
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const { confirmForgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await confirmForgotPassword(username, code, newPassword);
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Restablecer contraseña</h2>

      <form onSubmit={handleSubmit}>
        <label>Correo electrónico</label>
        <input
          type="email"
          placeholder="correo@ejemplo.com"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Código del correo</label>
        <input
          type="text"
          placeholder="Código"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <label>Nueva contraseña</label>
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button type="submit">Cambiar contraseña</button>
      </form>
    </div>
  );
};
