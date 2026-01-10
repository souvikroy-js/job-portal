import { hash, verify } from "@node-rs/argon2";
import { serverEnv } from "../env/serverEnv";

export const hashPasswordFunction = async (password: string) => {
  const hashedPassword = await hash(password, {
    secret: Buffer.from(serverEnv.BETTER_AUTH_SECRET),
  });

  return hashedPassword;
};

export const verifyPasswordFunction = async (data: {
  hash: string;
  password: string;
}) => {
  const { hash, password } = data;

  const verifiedPassword = await verify(hash, password, {
    secret: Buffer.from(serverEnv.BETTER_AUTH_SECRET),
  });

  return verifiedPassword;
};
