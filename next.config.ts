import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";

const lastCommitDate = execFileSync(
  "git",
  ["log", "-1", "--format=%cI"],
  { encoding: "utf8" },
).trim();

const nextConfig: NextConfig = {
  reactCompiler: true,
  env: {
    NEXT_PUBLIC_LAST_COMMIT_DATE: lastCommitDate,
  },
};

export default nextConfig;
