import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

type LayoutProps = {
  children: React.ReactNode;
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          padding: "24px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "16px",
          }}
        >
          <Link to="/" style={{ textDecoration: "none", fontWeight: 600 }}>
            SYCYG Auth PoC
          </Link>
          <Link to="/admin/create-user">Crear usuario</Link>

          {isAuthenticated ? (
            <button onClick={logout} style={{ fontSize: "0.9rem" }}>
              Cerrar sesión
            </button>
          ) : null}
        </header>

        {children}
      </div>
    </div>
  );
};
