// Who may sign in. This app holds one person's bank data and syncs it with a
// single server-wide Akahu token, so only allow-listed GitHub accounts get in.
//
// Defaults to the repo owner's GitHub account id. Set ALLOWED_GITHUB_IDS to a
// comma-separated list of numeric GitHub account ids to change it.
const DEFAULT_ALLOWED_GITHUB_IDS = ["21288505"];

export function allowedGithubIds(env: NodeJS.ProcessEnv = process.env): string[] {
  const raw = env.ALLOWED_GITHUB_IDS?.trim();
  if (!raw) return DEFAULT_ALLOWED_GITHUB_IDS;
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

export function isAllowedGithubAccount(
  provider: string | null | undefined,
  providerAccountId: string | number | null | undefined,
  env: NodeJS.ProcessEnv = process.env
): boolean {
  if (provider !== "github" || providerAccountId == null) return false;
  return allowedGithubIds(env).includes(String(providerAccountId));
}
