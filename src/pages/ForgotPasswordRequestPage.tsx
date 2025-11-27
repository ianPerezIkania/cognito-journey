import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export const ForgotPasswordRequestPage = () => {
  const [username, setUsername] = useState("");
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await forgotPassword(username);
    navigate("/forgot-password/confirm");
  };

  return (
    <div className="container">
      <h2>Recuperar contraseña</h2>

      <form onSubmit={handleSubmit}>
        <label>Correo electrónico</label>
        <input
          type="email"
          placeholder="correo@ejemplo.com"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button type="submit">Enviar código</button>
      </form>
    </div>
  );
};
