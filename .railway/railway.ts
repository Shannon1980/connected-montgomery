import { defineRailway, github, project, service } from "railway/iac";
// This repository manages only its own resources in the environment. Other
// repositories export their own partial name.
// See https://docs.railway.com/infrastructure-as-code#multi-repo-projects
export const partial = "connected-montgomery";
export default defineRailway(() => {
  const connectedMontgomery = service("connected-montgomery", {
    source: github("Shannon1980/connected-montgomery", { branch: "main", checkSuites: false }),
    build: { buildCommand: "npm run build", buildEnvironment: "V3", builder: "RAILPACK" },
    start: "npm start",
    healthcheck: "/",
    replicas: { "us-east4-eqdc4a": 1 },
  });

  return project("connected-montgomery", {
    variables: { managed: false },
    resources: [connectedMontgomery],
  });
});
