<!-- Source: Lalizatech/aria-v2 - AGENT_V2.md and e2e/approval.spec.ts. -->
# Approve-before-act: a write is only ever a proposal until the owner pins it

## AGENT_V2.md - full contract
   1| # Aria v2 agent loop (branch aria-v2)
   2| 
   3| Off by default. Turn on with `AGENT_V2=1` and a `MODEL_API_KEY` (OpenAI-compatible, same vars as before).
   4| 
   5| - `lib/agent-core/`: the loop. Read tools run now. Write tools (`send_email`, `create_event`) are only ever proposed.
   6| - Tool output (email, calendar text) is wrapped as `<untrusted_data>` and never counts as an instruction.
   7| - An approval fixes the exact tool and arguments (sha256), expires after 15 minutes, and runs once.
   8|   A changed recipient or time, a replay, a rejected or expired approval all refuse to run.
   9| - `lib/server/agent-v2.ts`: saves proposals to `approval_requests.details` (no schema change) and runs approved ones from the decide route.
  10| - `lib/server/providers.ts`: Gmail and Calendar are NOT connected. Reads say "not connected", writes throw.
  11|   `AGENT_V2_MOCK=1` gives a local demo inbox. Real Google providers need an OAuth app and the owner's yes.
  12| 
  13| Test: `node --experimental-strip-types --test tests/agent-core.test.ts` (Node 22.6+). Add as `test:agent-core` in package.json.
  14| 
  15| Not done / not tested: the server files were syntax-checked only, not built inside Next.js or run against Supabase.
  16| The old `simulate.ts` path still runs when the flag is off.
  17| 
  18| 
  19| 

## e2e/approval.spec.ts - the test that proves it
   1| import { test, expect, createAgent } from "./helpers";
   2| import type { Page } from "@playwright/test";
   3| 
   4| async function raiseApproval(page: Page) {
   5|   await page.getByLabel("Message your agent").fill("send an email to jordan@acme.com");
   6|   await page.getByRole("button", { name: "Send" }).click();
   7|   await expect(page.getByRole("region", { name: "Approval needed" })).toBeVisible();
   8| }
   9| 
  10| test.describe("F03 approve a sensitive action", () => {
  11|   test.beforeEach(async ({ page }) => {
  12|     await createAgent(page);
  13|     await raiseApproval(page);
  14|   });
  15| 
  16|   test("F03-H1 approve with an Always grant", async ({ page }) => {
  17|     await page.getByRole("radio", { name: /Always/ }).check();
  18|     await page.getByRole("button", { name: "Approve" }).click();
  19|     await expect(page.getByText(/Done — send an email/)).toBeVisible();
  20|     await expect(page.getByRole("region", { name: "Approval needed" })).toHaveCount(0);
  21|   });
  22| 
  23|   test("F03-H2 decline stops the action", async ({ page }) => {
  24|     await page.getByRole("button", { name: "Decline" }).click();
  25|     await expect(page.getByText(/I've stopped that/)).toBeVisible();
  26|   });
  27| 
  28|   test("F03-N1 second decision is not possible", async ({ page }) => {
  29|     await page.getByRole("button", { name: "Approve" }).click();
  30|     await expect(page.getByRole("button", { name: "Approve" })).toHaveCount(0);
  31|   });
  32| 
  33|   test("F03-E1 the approval shows up in activity", async ({ page }) => {
  34|     await page.getByRole("button", { name: "Decline" }).click();
  35|     await page.getByRole("link", { name: "Activity" }).click();
  36|     await expect(page.getByText(/You declined/)).toBeVisible();
  37|   });
  38| });
  39| 
  40| 
