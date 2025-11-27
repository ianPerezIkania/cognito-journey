import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  loginWithCognito,
  completeNewPasswordChallenge,
  forgotPasswordCognito,
  confirmForgotPasswordCognito,
  type AuthTokens,
  type LoginResult,
} from "./authService";

type NewPasswordChallengeState = {
  username: string;
  session: string;
} | null;

type AuthContextValue = {
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  newPasswordChallenge: NewPasswordChallengeState;

  login: (username: string, password: string) => Promise<LoginResult>;
  completeNewPassword: (newPassword: string) => Promise<void>;
  forgotPassword: (username: string) => Promise<void>;
  confirmForgotPassword: (
    username: string,
    code: string,
    newPassword: string
  ) => Promise<void>;

  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "authTokens";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [newPasswordChallenge, setNewPasswordChallenge] =
    useState<NewPasswordChallengeState>(null);

  const isAuthenticated = !!tokens;

  // 🧠 Cargar tokens desde localStorage al montar
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw) as AuthTokens;
      if (parsed && parsed.accessToken) {
        console.log("[Auth] Tokens cargados desde localStorage");
        setTokens(parsed);
      }
    } catch (err) {
      console.warn("[Auth] Error al leer tokens de localStorage", err);
    }
  }, []);

  // 🔐 Guardar tokens en estado + localStorage
  const persistTokens = (newTokens: AuthTokens | null) => {
    setTokens(newTokens);

    if (typeof window === "undefined") return;

    if (newTokens && newTokens.accessToken) {
      console.log("[Auth] Guardando tokens en localStorage");
      console.log("[Auth] AccessToken:", newTokens.accessToken);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newTokens));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  };

  const login = async (username: string, password: string): Promise<LoginResult> => {
    console.log("[Auth] Iniciando login para", username);
    const result = await loginWithCognito(username, password);

    if (result.type === "SUCCESS") {
      console.log("[Auth] Login SUCCESS, tokens recibidos");
      persistTokens(result.tokens);
      setNewPasswordChallenge(null);
    } else if (result.type === "NEW_PASSWORD_REQUIRED") {
      console.log("[Auth] Login requiere NEW_PASSWORD_REQUIRED");
      persistTokens(null);
      setNewPasswordChallenge({
        username: result.username,
        session: result.session,
      });
    }

    return result;
  };

  const completeNewPassword = async (newPassword: string): Promise<void> => {
    if (!newPasswordChallenge) {
      throw new Error("No hay desafío de nueva contraseña activo");
    }

    console.log(
      "[Auth] Completando NEW_PASSWORD_REQUIRED para",
      newPasswordChallenge.username
    );

    const tokensResult = await completeNewPasswordChallenge(
      newPasswordChallenge.username,
      newPasswordChallenge.session,
      newPassword
    );

    console.log("[Auth] NEW_PASSWORD_REQUIRED completado, tokens recibidos");
    persistTokens(tokensResult);
    setNewPasswordChallenge(null);
  };

  const forgotPassword = async (username: string): Promise<void> => {
    console.log("[Auth] ForgotPassword para", username);
    await forgotPasswordCognito(username);
  };

  const confirmForgotPassword = async (
    username: string,
    code: string,
    newPassword: string
  ): Promise<void> => {
    console.log("[Auth] ConfirmForgotPassword para", username);
    await confirmForgotPasswordCognito(username, code, newPassword);
  };

  const logout = () => {
    console.log("[Auth] Logout, limpiando tokens y localStorage");
    persistTokens(null);
    setNewPasswordChallenge(null);
  };

  const value: AuthContextValue = {
    tokens,
    isAuthenticated,
    newPasswordChallenge,
    login,
    completeNewPassword,
    forgotPassword,
    confirmForgotPassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
};
