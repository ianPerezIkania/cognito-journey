import { CognitoIdentityProviderClient } from "@aws-sdk/client-cognito-identity-provider";

const region = import.meta.env.VITE_COGNITO_REGION;

if (!region) {
  console.warn("VITE_COGNITO_REGION no está definido");
}

export const cognitoClient = new CognitoIdentityProviderClient({
  region,
});
