import {
  InitiateAuthCommand,
  RespondToAuthChallengeCommand,
  ForgotPasswordCommand,
  ConfirmForgotPasswordCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "./cognitoClient";

const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;

if (!clientId) {
  console.warn("VITE_COGNITO_CLIENT_ID no está definido");
}

export type AuthTokens = {
  accessToken: string;
  idToken?: string;
  refreshToken?: string;
};

export type LoginResult =
  | {
      type: "SUCCESS";
      tokens: AuthTokens;
    }
  | {
      type: "NEW_PASSWORD_REQUIRED";
      username: string;
      session: string;
    };

// 1) LOGIN (InitiateAuth)
export async function loginWithCognito(
  username: string,
  password: string
): Promise<LoginResult> {
  const cmd = new InitiateAuthCommand({
    AuthFlow: "USER_PASSWORD_AUTH",
    ClientId: clientId,
    AuthParameters: {
      USERNAME: username,
      PASSWORD: password,
    },
  });

  const res = await cognitoClient.send(cmd);

  // Caso desafío de nueva contraseña
  if (res.ChallengeName === "NEW_PASSWORD_REQUIRED" && res.Session) {
    return {
      type: "NEW_PASSWORD_REQUIRED",
      username,
      session: res.Session,
    };
  }

  // Caso login exitoso normal
  const authResult = res.AuthenticationResult;
  if (authResult?.AccessToken) {
    return {
      type: "SUCCESS",
      tokens: {
        accessToken: authResult.AccessToken,
        idToken: authResult.IdToken,
        refreshToken: authResult.RefreshToken,
      },
    };
  }

  throw new Error("Respuesta de login inesperada de Cognito");
}

// 2) COMPLETAR NEW_PASSWORD_REQUIRED
export async function completeNewPasswordChallenge(
  username: string,
  session: string,
  newPassword: string
): Promise<AuthTokens> {
  const cmd = new RespondToAuthChallengeCommand({
    ClientId: clientId,
    ChallengeName: "NEW_PASSWORD_REQUIRED",
    Session: session,
    ChallengeResponses: {
      USERNAME: username,
      NEW_PASSWORD: newPassword,
    },
  });

  const res = await cognitoClient.send(cmd);
  const authResult = res.AuthenticationResult;

  if (!authResult?.AccessToken) {
    throw new Error("No se recibieron tokens al completar NEW_PASSWORD_REQUIRED");
  }

  return {
    accessToken: authResult.AccessToken,
    idToken: authResult.IdToken,
    refreshToken: authResult.RefreshToken,
  };
}

// 3) FORGOT PASSWORD (envía código al correo)
export async function forgotPasswordCognito(username: string): Promise<void> {
  const cmd = new ForgotPasswordCommand({
    ClientId: clientId,
    Username: username,
  });

  await cognitoClient.send(cmd);
}

// 4) CONFIRM FORGOT PASSWORD (código + nueva password)
export async function confirmForgotPasswordCognito(
  username: string,
  code: string,
  newPassword: string
): Promise<void> {
  const cmd = new ConfirmForgotPasswordCommand({
    ClientId: clientId,
    Username: username,
    ConfirmationCode: code,
    Password: newPassword,
  });

  await cognitoClient.send(cmd);
}
