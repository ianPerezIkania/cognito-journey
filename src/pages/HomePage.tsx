import React from "react";
import { useAuth } from "../auth/AuthContext";

export const HomePage: React.FC = () => {
  const { tokens } = useAuth();

  return (
    <>
      <h1 style={{ marginBottom: "16px" }}>Home protegida</h1>
      <p>Estás autenticado (PoC).</p>
      {tokens?.accessToken && (
        <div style={{ marginTop: "12px", fontSize: "0.8rem", wordBreak: "break-all" }}>
          <strong>Access Token (preview):</strong>
          <div>{tokens.accessToken}</div>
        </div>
      )}
    </>
  );
};
