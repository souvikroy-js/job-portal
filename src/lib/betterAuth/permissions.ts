import { createAccessControl } from "better-auth/plugins";

/**
 * make sure to use `as const` so typescript can infer the type correctly
 */
const statement = {
  project: ["create", "share", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const user = ac.newRole({
  project: ["create"],
});

export const admin = ac.newRole({
  project: ["create", "update"],
});
