import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export const NewPasswordPage = () => {
  const [password, setPassword] = useState("");
  const { completeNewPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await completeNewPassword(password);
    navigate("/home");
  };

  return (
    <div className="container">
      <h2>Nueva contraseña</h2>

      <form onSubmit={handleSubmit}>
        <label>Nueva contraseña</label>
        <input
          type="password"
          placeholder="Introduce una contraseña nueva"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Guardar contraseña</button>
      </form>
    </div>
  );
};
