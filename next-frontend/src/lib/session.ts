import { SignJWT, jwtVerify } from "jose";

export type SessionUser = {
  id: string;
  email: string;
};

function getSecretKey() {
  const secret = process.env.AUTH_SECRET ?? "dev-auth-secret-change-in-production";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: SessionUser) {
  return new SignJWT({ id: user.id, email: user.email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify(token, getSecretKey());
  return {
    id: payload.id as string,
    email: payload.email as string,
  };
}

export function getSessionSecretKey() {
  return getSecretKey();
}
