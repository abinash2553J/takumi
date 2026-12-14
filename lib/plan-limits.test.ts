import assert from "node:assert/strict";
import test from "node:test";
import { entitlementsFromFeatures } from "./plan-limits";

test("maps the current Clerk billing feature slugs", () => {
  const entitlements = entitlementsFromFeatures([
    "500_agent_prompts_per_month",
    "unlimited_worspaces",
    "public_sharing",
    "pdf_export",
  ]);

  assert.equal(entitlements.promptLimitPerMember, 500);
  assert.equal(entitlements.unlimitedWorkspaces, true);
  assert.equal(entitlements.publicSharing, true);
  assert.equal(entitlements.pdfExport, true);
});

test("prefers the larger prompt allowance and accepts canonical feature slugs", () => {
  const entitlements = entitlementsFromFeatures([
    "agent_prompts_2000",
    "agent_prompts_500",
    "unlimited_workspaces",
  ]);

  assert.equal(entitlements.promptLimitPerMember, 2000);
  assert.equal(entitlements.unlimitedWorkspaces, true);
});
