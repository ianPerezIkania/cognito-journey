import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { Layout } from "./components/Layout";
import { LoginPage } from "./pages/LoginPage";
import { NewPasswordPage } from "./pages/NewPasswordPage";
import { ForgotPasswordRequestPage } from "./pages/ForgotPasswordRequestPage";
import { ForgotPasswordConfirmPage } from "./pages/ForgotPasswordConfirmPage";
import { HomePage } from "./pages/HomePage";
import { AdminCreateUserPage } from "./pages/AdminCreateUserPage";

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/new-password" element={<NewPasswordPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordRequestPage />} />
            <Route
              path="/forgot-password/confirm"
              element={<ForgotPasswordConfirmPage />}
            />
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <HomePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/create-user"
              element={
                <PrivateRoute>
                  <AdminCreateUserPage />
                </PrivateRoute>
              }
            />
            <Route path="*" element={<p>404 - No encontrado</p>} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
