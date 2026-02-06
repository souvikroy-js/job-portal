import { createAuthClient } from "better-auth/react";
import { clientEnv } from "../env/clientEnv";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { auth } from "./auth";
import { ac, admin, user } from "./permissions";
import { adminClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: clientEnv.NEXT_PUBLIC_BETTER_AUTH_URL,
  plugins: [
    inferAdditionalFields<typeof auth>(),
    adminClient({
      ac,
      roles: {
        admin,
        user,
      },
    }),
  ],
});
