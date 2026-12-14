import assert from "node:assert/strict";
import test from "node:test";
import { entitlementsFromFeatures, FREE_MONTHLY_PROMPTS } from "./plan-limits";

test("maps the current Clerk billing feature slugs", () => {
  const entitlements = entitlementsFromFeatures([
    "agent_prompts_500",
    "unlimited_workspaces",
    "public_sharing",
    "pdf_export",
  ]);

  assert.equal(entitlements.isPaid, true);
  assert.equal(entitlements.promptLimitPerMember, 500);
  assert.equal(entitlements.unlimitedWorkspaces, true);
  assert.equal(entitlements.publicSharing, true);
  assert.equal(entitlements.pdfExport, true);
});

test("prefers the larger configured prompt allowance", () => {
  const entitlements = entitlementsFromFeatures([
    "agent_prompts_2000",
    "agent_prompts_500",
    "unlimited_workspaces",
  ]);

  assert.equal(entitlements.isPaid, true);
  assert.equal(entitlements.promptLimitPerMember, 2000);
  assert.equal(entitlements.unlimitedWorkspaces, true);
});

test("uses free-plan limits when paid features are absent", () => {
  const entitlements = entitlementsFromFeatures([]);

  assert.equal(entitlements.isPaid, false);
  assert.equal(entitlements.promptLimitPerMember, FREE_MONTHLY_PROMPTS);
  assert.equal(entitlements.unlimitedWorkspaces, false);
  assert.equal(entitlements.publicSharing, false);
  assert.equal(entitlements.pdfExport, false);
});
