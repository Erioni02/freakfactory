# Continue Previous Task

> **Workspace:** c:\Users\Admin\Desktop\freakfactory

---

**User**

`C:\Users\Admin\Downloads\Analyze Freakonomics Text.md` here is what we talked on a recent task on this folder but my credits ran out so I changed my account to this one so continue working

**Assistant**

The user has a file at C:\Users\Admin\Downloads\Analyze Freakonomics Text.md that describes a recent task. Let me read it first.

The file is large. Let me read it in chunks.

This is a long transcript file. Let me continue reading to understand the task and where it left off. Let me read more chunks.

This is a long transcript. Let me read more to know where the previous session left off, and what remains. Let me continue.

Let me continue reading to understand where the conversation left off. Let me read the rest.

This is very long. Let me jump to the end to see final status. Let me check total lines and read the last portion.

4753 lines. Let me read the tail to see the final state, and also skim key sections. Let me read the last ~400 lines.

The file ends at line 4753 but I read to 4759? The file has 4753 lines. Let me read the last ~100 lines to see the final state and what the user's last action/request was, and what was left incomplete.

Let me read from 4650 to end.

I've read the session log. Let me now inspect the actual current state of the project to see what's done and what remains.

Let me look at the source tree and the latest report to determine remaining work.

New files vs. the transcript: collection.ts, orders.ts, specimen.ts, weekly.ts, share.ts. Also GalleryScene.ts. So features were added. And modals.ts, daily.ts exist.

Notably ACTIONBUTTON.ts is gone (deleted). Good.

Now let me read the reports to determine what's been done and what's pending. Let me read REPORT.md, REPORT-PHASE2.md, REPORT-PHASE3.md. These may be big. Let me check sizes... Let me just read them.

Actually, more important: the user says "continue working". I need to determine the spec's full remaining scope and what's incomplete. Let me read the report files and the spec.

Let me read the report files. Let me start with REPORT-PHASE3.md (latest).

So Phase 3 report is in progress, Sprint 1 complete. The next is Sprint 2 — weekly contracts, customers, mystery specimen. Let me look at the source files: weekly.ts and orders.ts already exist, so some Sprint 2 work may be done or partially. Let me check.

Let me also read REPORT-PHASE2.md and the spec to understand the full scope. But most important: figure out what's done vs. pending.

Let me check the existing new files: weekly.ts, orders.ts, specimen.ts, collection.ts, share.ts, and see if they're wired in.

Actually, given the size, let me be strategic. The user wants me to continue. The last report says "Next: Sprint 2 — weekly contracts, customers, mystery specimen." And files weekly.ts, orders.ts, specimen.ts exist — so Sprint 2 may be partly or fully done but not yet reported/verified.

Wait — but the memory reminder mentions sessions dated 2026-12-27 about the Daily Goals UI fixes, which is Phase 2 stuff. And the report is Phase 3. Hmm, the memory could be from Phase 2 sessions.

Let me check the modification times / content. Actually let me just read the key new files to see their state.

Let me read weekly.ts, orders.ts, specimen.ts, and check if they're referenced in GameScene/Hud/modals.

Let me also read the tail of the transcript file to see the very last thing — actually I already saw it ends mid-sentence at line 4753. The transcript ends mid-work on ff-modals.mjs which was Sprint 1 modal work... but the report says Sprint 1 modal is complete. Hmm, the transcript might be from a different (earlier) session than the report.

Wait, the transcript's last content is about writing ff-modals.mjs harness — which corresponds to "Sprint 1 — Modal fit & touch targets (Phase 8.2)" in the report. And the report says Sprint 1 is complete. So the transcript may have ended right around there, and then more was done.

Hmm, but the transcript's mid portion discussed daily rewards implementation planning. And it ended at modal harness. Confusing. The transcript file is named "Analyze Freakonomics Text.md" — it's an export of a session. It might be a collection of a few sessions.

Anyway, the practical approach: determine the current actual state, then continue with the next sprint (Sprint 2: weekly contracts, customers, mystery specimen) per the report, OR whatever is incomplete.

Let me check what exists. Let me read the spec too. Where is the spec? The transcript referenced long-text files in AppData. Let me find them.

Let me search for the spec file.

Let me do parallel exploration: read weekly.ts, orders.ts, specimen.ts, and grep for their usage.

weekly.ts is implemented. But is it wired into the game? Let me check where weekly is used. Let me grep for "weekly" in src.

Also orders.ts and specimen.ts. Let me grep for imports/usages.

So weekly is used in modals.ts, state.ts, save.ts. So Sprint 2 seems to be implemented. Let me check whether it's complete and verified. Let me grep for orders and specimen usage.

Let me check the state of things: does the game typecheck/build? Is there a Phase 3 report section for Sprint 2? No — the report ends at Sprint 1. So Sprint 2 code was written but not reported. OR it's partially done.

Let me check: is there a WeeklyModal in modals.ts? And orders/specimen usage.

Let me grep for "OrdersModal|WeeklyModal|Specimen|Research|Lab".

WeeklyModal exists. Orders and specimen? Let me grep for orders/specimen usage in modals/state.

Let me check the current status more efficiently. Let me look at the git-like state — is there a way to know what's done? Let me check the transcript tail once more, but it ended at modal harness. The report says Sprint 1 complete. So the transcript is probably from before Sprint 1 modal completion... but the report is more recent. Confusing but fine.

Actually, the memory reminder's recent topics mention "每日目标" (Daily Goals) sessions on 2026-12-27 (which is in the future relative to today 2026-12-24 — dates in memory seem off). Those are Phase 2 sessions.

Let me determine the actual pending work. Key: read REPORT-PHASE2.md to see what phase 2 promised and what "Sprint 2/3" items remain. And the spec itself.

Let me find the spec file. It's in a long-text path. Let me search.

Actually — the most efficient path: ask the user? No, I should determine and continue.

Let me check: does the project build? Let me run typecheck. And let me read the reports + the end of Phase 3 report to see planned remaining sprints.

Actually the Phase 3 report explicitly ends: "_(Sprint 1 complete. Next: Sprint 2 — weekly contracts, customers, mystery specimen.)_". But weekly.ts, orders.ts, specimen.ts, WeeklyModal exist. So Sprint 2 is at least partially implemented after the report was written.

Let me verify by reading orders.ts and specimen.ts quickly and grep usage. And check if there's a Sprint 2 section anywhere (maybe in a different file, or the report wasn't updated).

Let me grep for "orders" and "specimen" usages.

So Sprint 2 (weekly, orders, specimen) is fully implemented and wired in state.ts and modals.ts (WeeklyModal). So the project is further along than the Phase 3 report (which only documented Sprint 1).

Wait — is there a WeeklyModal but is it exposed? Let me check GameScene for openWeekly and Hud button. Let me grep.

Actually the report says "Next: Sprint 2". But the code has Sprint 2. So either the report wasn't updated, or there's a newer report. Let me re-check: maybe the transcript's session was the one that implemented Sprint 2 and beyond, and the report file just wasn't updated. The transcript ended at modal harness (Sprint 1). Hmm.

Wait, maybe there are more reports I haven't seen. There's REPORT.md, REPORT-PHASE2.md, REPORT-PHASE3.md. Let me check the modified timestamps to know which is newest.

Let me check file modification times.

The most recent source edits: modals.ts (11:03 PM), state.ts (11:02), weekly.ts (11:01), orders.ts (11:01), save.ts (11:00), specimen.ts (11:00), daily.ts (10:59). These were edited AFTER the report (10:23 PM). So Sprint 2 was implemented after the report was written, and the report was not updated. So the last session ended mid-Sprint-2 (or just finished Sprint 2 code) and the credits ran out.

So the state: Sprint 2 (weekly contracts, customers/orders, mystery specimen) code exists but hasn't been verified/reported. Possibly incomplete/buggy. Also the dev-server.log at 11:03 suggests the dev server is running.

My task: continue. The natural next step is to:
1. Verify the current code compiles (typecheck/build).
2. Verify Sprint 2 features work (run harnesses / capture screenshots).
3. Update the report.
4. Possibly continue with remaining sprints (Sprint 3: Research Lab, factory customization, etc.).

But I should confirm with the user what they want, or just continue. The user said "continue working". Given the last activity was mid-Sprint-2, the best move is: verify current state, then continue implementing remaining spec items.

Let me first understand the full spec to know remaining scope. Let me find the spec file. It was referenced as long-text files in AppData. Let me search for it.

Let me look for the spec text file.

Three spec files. The most recent (9:15 PM 12/27) is likely the current active spec. Let me read it.

Now I have the full spec. The implementation order:
- Sprint 1 — Core completion: ✓ done (collection grid, mutations, landscape layout, modal touch targets).
- Sprint 2 — Retention: weekly contracts ✓, customers/orders ✓ (code), mystery specimen ✓ (code). Just needs verification + report.
- Sprint 3 — Research Lab, research branches, factory customization. NOT done (no research.ts or customization).
- Sprint 4 — Rare discovery celebrations, improved sharing cards, collection milestone presentation, CrazyGames first-impression. Partially done (share exists; collection milestones done).
- Sprint 5 — Release QA.

So the remaining work: Sprint 3 (Research Lab + Factory Customization), Sprint 4 items, Sprint 5 QA + final report.

Given the user says "continue working", the appropriate continuation is to:
1. First verify current state compiles (typecheck/build) and that Sprint 2 works.
2. Implement Sprint 3: Research Lab + Factory Customization.
3. Sprint 4 items.
4. Update report.

That's a large amount. Let me be strategic and use subagents for exploration while I plan.

But first — critical: I should verify the current code state compiles. Let me run typecheck. And check the dev server.

Let me also check the memory files for more context on what was in progress.

Let me run typecheck and read the memory topics. Actually, let me first check whether there's a partially-written Research Lab. Grep for "research" / "Research".

Now I understand the state. Let me verify the current code compiles and check the dev server.

The build is broken — the previous session was interrupted mid-implementation. Let me examine the `GameApi` interface and the `WeeklyModal` that expects the missing methods.

Now let me look at the GameApi interface in modals.ts and the WeeklyModal to understand what methods are needed, then check state.ts for the corresponding state methods.

Let me read modals.ts around GameApi interface and WeeklyModal.

So the WeeklyModal (with tabs: contracts, ultimate, orders, specimen) exists in modals.ts and calls `api.weeklyClaimContract(i)`, `api.weeklyClaimBonus()`, `api.weeklyClaimUltimate()`, `api.weeklyClaimOrder(i)`, `api.weeklyClaimSpecimen()`.

I need to implement these methods in GameScene. They should delegate to state methods. Let me check state.ts for the corresponding methods.

Let me read the GameApi interface fully (modals.ts lines 89-131) and state.ts relevant methods.

Now I need to see how GameScene currently implements similar claims (dailyClaimReward etc.) so I can mirror the pattern for weekly. Let me read GameScene around line 690-760 (openUpgrades/openDex/openSettings/openDaily) and the daily claim methods.

Let me read GameScene 680-960.

Now let me look at the state.ts methods for weekly/orders/specimen to know what's available. Let me read state.ts around lines 560-720.

The GameState has `research`, `addResearch`, `week()`, `returnLoopRollover()`, `weeklyContracts()`, `weeklyCount()`, `weeklyTabReady()`, `weeklyReady()`, `orders()`. But there's no claim methods on GameState for weekly — the claims are done in GameScene directly (like daily claims). Let me check whether state.ts has any claim methods for weekly... The grep earlier didn't show any. So GameScene must implement the claim logic itself, mutating `state.d.weekly` directly, like it does for daily.

Let me look at the WeeklyModal in modals.ts (lines 1370-1700) to understand the exact data it reads and what the claims should do (rewards). Let me read it.

Now I understand what the WeeklyModal needs. The GameScene must implement:
- `weeklyClaimContract(i)` — pay weeklyReward(tier, income) coins + weeklyResearch(tier) RP, set claimed[i]=true.
- `weeklyClaimBonus()` — pay weeklyBonus(income), set bonusClaimed=true.
- `weeklyClaimUltimate()` — pay ultimateCoins(income) + ultimateResearch() RP, set ultClaimed=true, ultDone++, badges push ULTIMATE_BADGE; reset ultProg for repeat.
- `weeklyClaimOrder(i)` — pay orderReward(tier, income) + orderResearch, set claimed[i]=true.
- `weeklyClaimSpecimen()` — pay specimenReward(income) + specimenResearch(), set claimed=true; add badge.

Also need to import from weekly/orders/specimen in GameScene, and add an openWeekly method + HUD button? Let me check Hud for a weekly button. Let me check Hud.ts interface options.

Also, importantly, the state must actually track progress. `track()` calls `dailyCount` and `weeklyCount`. Is `track` used? Let me check. Also `returnLoopRollover` must be called somewhere (GameScene create calls dailyRollover, not returnLoopRollover). Let me check.

Let me look at how dailyRollover and the state's tracking integrate. Let me read state.ts fully to understand. Actually let me read the relevant portions: fuse (lines ~280-320), and where track/orderProgress/specimenFuse are called.

Let me read state.ts from ~40 to ~330.

Actually, let me be efficient: let me use a search subagent to map out the state.ts tracking integration and what's missing, while I read Hud.ts and the modals imports. Hmm, but I need precise info to write code.

Let me just read state.ts key parts. Let me look at the fuse method and daily methods.

Let me grep for "track(" and "orderProgress" and "specimenFuse" and "returnLoopRollover" usage.

So the state tracking (track → dailyCount + weeklyCount) is wired into fuse/place/sell/upgrade/parts. orderProgress and specimenFuse are called in fuse. Good.

But `returnLoopRollover()` is never called! That means `syncWeekly`, `syncSpecimen`, `syncOrders` never run, so weekly contracts won't roll over and orders won't be generated. And `dailyRollover()` — let me check what it does. Let me read state.ts dailyRollover (461) and see if it calls returnLoopRollover.

Let me read state.ts lines 455-555.

OK. So `dailyRollover()` only handles daily. `returnLoopRollover()` handles weekly/orders/specimen but is never called. This is a gap: the weekly system won't roll over.

Let me check the state.ts `today()` and `week()`. Also there's `refreshDaily`.

So to fix and complete Sprint 2, I need to:
1. Implement the 5 weekly claim methods in GameScene.
2. Add an `openWeekly` method + HUD button to access the WeeklyModal.
3. Call `returnLoopRollover()` in GameScene create (and maybe on return).
4. Add a HUD weekly button + badge (state.weeklyReady()).
5. Import needed functions (weeklyReward, weeklyResearch, weeklyBonus, ultimateCoins, ultimateResearch, ULTIMATE_BADGE; orderReward, orderResearch; specimenReward, specimenResearch, specimenBadgeName?).

Let me check what orders.ts and specimen.ts export (orderReward, research function names).

Let me read orders.ts and specimen.ts exports.

Good. orders.ts exports: orderReward, CUSTOMER_BY_ID, orderText, OrderDef, etc. Also `specimenReward`, `specimenResearch`, `specimenBadgeName`, `specimenFor`, `specimenClues`, `cluesUnlocked`.

Let me read specimen.ts to confirm exports.

Now I have all I need to implement the GameScene weekly claim methods. Let me also check the Hud for how buttons are laid out and whether there's a weekly button. And check how DailyModal is opened via HUD `daily` callback, so I can add a `weekly` callback similarly.

Let me read Hud.ts.

The HUD has no weekly button. So I need to add a weekly button + badge. That's a layout change in the HUD (risky, since landscape packing is tight). Hmm.

Alternative: Put the Weekly access inside the DailyModal? No — separate system. The spec wants a dedicated weekly interface. But adding a new top-bar button could break the carefully-tuned landscape layout.

Options:
1. Add a "WEEKLY" button to the HUD. Need to fit it in both orientations. Portrait: there's row 2 (daily + boost). Could add weekly next to boost? Row 2 currently: daily (344 wide at mx=20) + boost (300) starting at dailyX+dailyW/2+24. At 1080 width, daily ends at 364, boost spans ~388..688. Could add weekly at ~712..? That fits within 1080 (with settings/dex/shop on row 1). Actually weekly would be a third row-2 item. Hmm at 1080 width: after boost ends at 688, weekly 344 wide → 712..1056. Fits! Good for portrait 1080.
   But at small portrait (logical still 1080 since fixed design), it's the same logical, so fine.
   
   Landscape: top bar single row already packed: money panel(250..), then right cluster settings, dex, upgrades, daily, boost. Adding weekly would overflow. Hmm. In landscape there's a lot of horizontal space (1920 wide). The cluster is right-aligned from 1900 leftward: settings(122)/dex(122)/upgrades(300)/daily(300)/boost(250) + gaps ≈ 122+16+122+16+300+16+300+16+250 = 1158, occupying 742..1900. Money panel ends at 650. So there's space between 650 and 742 (92px) — not enough for a 300 wide button. Adding weekly (300) would need 300+16 more → would push left into money panel (742-316=426 < 650). Overlap.

   Hmm. So landscape is tight. But wait — the landscape HUD uses dynamic minBox. On desktop 1920, minBox small → rb=max(122,minBox). At desktop, minBox = cssTarget(46) which for a large screen is small (46 CSS px at scale ~1 → 46 logical but min 122). So rb=122. Fine.

   To fit weekly in landscape, I could shrink the daily button or make weekly a smaller icon button. Alternatively, place the weekly button in row 2 concept doesn't exist in landscape.

2. Alternative: Integrate the Weekly hub access from the DailyModal (e.g., a button "WEEKLY CONTRACTS" linking to it). But spec wants dedicated interface; having it reachable is what matters. Hmm, but the HUD daily badge is for daily. 

3. Simplest and safest: Add a weekly icon button (round) near dex, with a badge. Round buttons are smaller (122). In landscape right cluster: add weekly round button. New cluster: settings(122)+dex(122)+weekly(122)+upgrades(300)+daily(300)+boost(250)+5 gaps(16)=122*3+300+300+250+80=1296 → occupies 604..1900. Money panel ends at 650 → overlap (604 < 650). Still tight.

Hmm. Actually wait, money panel is at mx=250, mw=400 → ends 650. So cluster must start > 650+margin. 1920-650-16 = 1254 available. Cluster with extra round button = 1296 > 1254. Slightly over.

I could reduce the money panel width in landscape (mw=400 → 360) → ends 610 → available 1294 ≈ 1296. Borderline.

Alternatively reduce round button size? No.

Alternatively, put weekly in a different place in landscape — e.g., under the belt on the left? There's a big empty area in landscape below the HUD on the far left? Actually in landscape, fusion panel is at (26,354) and pods at (width-PODS_W-26, 354). The middle has the belt. Hmm.

This is getting complicated. Given the risk, let me reconsider: maybe the intended design (from the previous session) was to add the weekly hub into the existing DailyModal? No, WeeklyModal is separate.

Hmm, let me check: maybe GameScene already imports WeeklyModal? The import line 31 doesn't include WeeklyModal. So it's not wired at all. The previous session created WeeklyModal but never wired it. 

Given the tight landscape layout, the cleanest low-risk approach: make the weekly access a **button inside the Daily Hub** — no. 

Actually, better idea: The daily button opens DailyModal. I could add a "WEEKLY" tab/button at the top of the DailyModal that opens WeeklyModal. That keeps the HUD unchanged (no layout risk) and still provides a dedicated weekly interface. But the badge/notification for weekly readiness wouldn't show on the HUD.

Hmm, but the spec (Phase 2/3) wants weekly contracts as a first-class system. A HUD entry with a badge is important for visibility.

Let me look at the actual available space more carefully. Actually, let me reconsider the portrait layout: portrait has row1: money(20..420), then settings/dex/upgrades(SHOP) on the right of row 1 (upgrades ~ 500..740ish, dex ~ ?, settings at right edge). Row 2: daily (344) + boost (300). There IS room in row 2 for a weekly button on portrait (up to x=1056). So portrait is fine.

Landscape: Hmm.

Wait — let me re-examine: is `boost` even shown? Only if adsAvailable. On CrazyGames yes. 

Let me compute the exact landscape layout with current code at desktop 1920:
- x = 1900
- settings round rb → center 1900-61=1839, spans 1778..1900
- x -= rstep(122+16=138) → 1762; dex center 1701, spans 1640..1762
- x -= 138 → 1624; upgrades uw=300, center 1624-150=1474, spans 1324..1624
- x -= 316 → 1308; daily dailyW=300, dailyX = x - 150 = 1158, spans 1008..1308
- x -= 316 → 992; boost bw=250, center 992-125=867, spans 742..992
So cluster spans 742..1900. Money ends 650. Gap 92. Good.

To add weekly (round 122): insert between dex and upgrades (or after upgrades). Adding one round: total +138. Cluster would span 604..1900 → overlaps money panel (ends 650) by 46px. 

Fix: reduce money panel width in landscape from 400 to 340 → ends 590. Then cluster 604..1900 works with 14px gap. Money text size 52 at mx+100=350, "$123.4M" ~ maybe 250px wide → ends ~600. Hmm 340 width ends at 590, text might overflow slightly. But money() formats short e.g. "$1.2M". Probably fine but risky.

Alternatively shrink gap or upgrades width. Or: place the weekly button NOT in the top cluster but as a floating button elsewhere.

Hmm, let me reconsider. Actually, maybe simpler: in landscape, the button row could use a smaller gap (16→10) and upgrades uw 300→260. Eh.

Alternatively — reconsider whether we need a HUD button at all. The DailyModal could contain a big "WEEKLY CONTRACTS" button (like a secondary hub), OR the daily HUD badge could also light for weekly. Hmm.

Actually, you know what, let me look at whether the previous session intended the weekly to be opened from the HUD. Let me check git? Not a repo. Let me check if `openWeekly` referenced anywhere in preview harnesses or the report. The report says Sprint 2 not started. So no.

OK, decision: I'll add a weekly access point. To minimize risk, I'll add it as a **portrait row-2 button** and a **landscape top-bar button**, and adjust the landscape money panel width slightly if needed. Actually, let me reconsider: maybe put the weekly button in the SAME position as daily but as part of a 3rd element... 

Hmm, let me step back and think about overall priorities and time. The main remaining scope is Sprint 3 (Research Lab + Factory Customization) — a big chunk — plus Sprint 4 and 5. This is a LOT.

Given the user just says "continue working", I should:
1. Fix the build (implement the 5 weekly claim methods + wire the WeeklyModal open + rollover). This is clearly the immediate unfinished work.
2. Then continue Sprint 3 (Research Lab, customization) as the next big items.
3. Update the report.

But that's enormous. Let me be pragmatic and prioritize: FIRST make it build and make Sprint 2 actually reachable/working and verified. Then assess.

Actually, I realize I should check: maybe the WeeklyModal is meant to be opened from within the DailyModal or from a HUD button that was also not yet added. Let me check Hud handlers: the HudHandlers interface has daily + dailyReady. There's no weekly. So I need to add weekly handling to Hud, or open weekly from somewhere.

Let me look at DailyModal to see if there's any hook to weekly. Let me read DailyModal (1038-1370).

Hmm, this is a lot of reading. Let me use a subagent to gather the precise structure of modals.ts (Modal base class, Button, Tabs APIs, DailyModal header, helpers like customerFace) and report back concisely, while I plan.

Actually, I already have a good understanding. Let me focus.

Let me first fix the build minimally and correctly:

In GameScene:
- import `weeklyBonus, weeklyResearch, weeklyReward, ultimateCoins, ultimateResearch, ULTIMATE_BADGE` from weekly.
- import `orderReward, CUSTOMER_BY_ID`(maybe not needed) from orders.
- import `specimenBadge, specimenBadgeName, specimenResearch, specimenReward, specimenFor` from specimen.
- Add `openWeekly()` + `weekly` handler in Hud.
- Add the 5 claim methods.
- Call `state.returnLoopRollover()` in create (and in onReturn).

Let me now check how the daily badge/tabs readiness pattern works for the HUD, to add a weekly button.

Then the HUD: add a `weekly` + `weeklyReady` handler, a weekly button, and a weekly badge.

Given landscape space concerns, let me check: what if I place the weekly button in portrait row 2 after boost, and in landscape... hmm.

Actually, wait. Let me reconsider the landscape layout. What if I place the weekly button as a round button and REDUCE the gap? Or — what if weekly replaces a spot... no.

Alternatively, I could reduce the money panel in landscape. Let me look: portrait mx=20 mw=400; landscape mx=250 mw=400. Why 250? Possibly to avoid the background art. Let me check makeBackground for a top-left logo. Let me grep lab.ts.

Hmm, rather than guess, let me just place the weekly button and verify with the existing ff-landscape.mjs harness which checks overlaps and on-screen sizes across 9 viewports. If it overlaps, the harness will catch it, and I can adjust. That's the right engineering approach.

So plan:
1. Add weekly to HudHandlers + a weekly round button with badge.
2. Add openWeekly + claims in GameScene.
3. Add returnLoopRollover call.
4. Typecheck, build.
5. Run ff-landscape.mjs (and possibly add weekly button to its checks) and ff-modals.mjs (add weekly modal).

Let me look at Hud update() to add weeklyBadge visibility. And the makeBadge pattern is there.

Let me now check modals.ts imports to ensure I know the helper imports available (weekly functions already imported in modals.ts). Let me read the top of modals.ts.

Good. Now let me check state.ts imports to see what's imported from weekly/orders/specimen so I can use consistent names, and to see if there are state-level helper methods I need (e.g., specimenBadge for claiming).

Let me read state.ts top imports and the fuse method region.

Now let me plan the implementation. First, let me set up a todo list.

Actually let me first read the FuseResult / fuse method to understand `focus` for rewards and to make sure the tracking works. Let me read state.ts 230-310.

Now I have enough to implement the claims. But the reward granting (coins + research) is best done in GameScene (which has payout/fx). Let me design the claim methods to mutate state and return the amounts, then GameScene pays out. Following the daily pattern (GameScene mutates `state.d.daily` directly), I'll do the same for weekly: mutate `state.d.weekly` directly and call `state.markDirty()`.

Let me check `markDirty` exists. Let me grep.

Actually GameScene uses `st.markDirty()`. Let me confirm it exists in state.ts.

Let me also check `addResearch` emits 'research'.

Let me now write the GameScene methods. I'll add:

```ts
// ====================================================================== weekly hub
private openWeekly() {
  if (Modal.anyOpen) return;
  new WeeklyModal(this);
}

weeklyClaimContract(i: number) {
  const st = this.state;
  const w = st.d.weekly;
  const c = st.weeklyContracts()[i];
  if (!c || w.claimed[i] || w.prog[i] < c.target) return;
  w.claimed[i] = true;
  st.markDirty();
  st.addResearch(weeklyResearch(c.tier));
  this.payout(weeklyReward(c.tier, st.incomePerSec()));
}

weeklyClaimBonus() {
  const st = this.state;
  const w = st.d.weekly;
  if (!w.claimed.every(Boolean) || w.bonusClaimed) return;
  w.bonusClaimed = true;
  st.markDirty();
  this.fxTop.confettiAt(this.scale.width/2, this.scale.height/2, 60);
  Audio.fanfare();
  this.payout(weeklyBonus(st.incomePerSec()));
}

weeklyClaimUltimate() {
  const st = this.state;
  const w = st.d.weekly;
  const ready = w.ultProg.every((v, i) => v >= ULTIMATE_GOALS[i].target);
  if (!ready || w.ultClaimed) return;
  w.ultClaimed = true;
  w.ultDone++;
  if (!w.badges.includes(ULTIMATE_BADGE)) w.badges.push(ULTIMATE_BADGE);
  st.markDirty();
  st.addResearch(ultimateResearch());
  this.fxTop.confettiAt(...);
  Audio.fanfare();
  this.payout(ultimateCoins(st.incomePerSec()));
}
```

Wait — but the ultimate is repeatable ("lifetime ultimate completions (repeat completions still pay out)"). If `ultClaimed` stays true, the button shows COLLECTED and can't be re-claimed. Hmm. Let's look: `ultClaimed` is per-week. The comment says "repeat completions still pay out". The modal shows "COLLECTED" if ultClaimed. So within a week, once claimed, done. Repeat = next week (new week resets ultProg and ultClaimed). And ultDone counts lifetime. That's fine. So set ultClaimed = true and leave ultProg (so it shows completed). Good.

For specimen:
```ts
weeklyClaimSpecimen() {
  const st = this.state;
  const s = st.d.specimen;
  if (!s.solved || s.claimed) return;
  s.claimed = true;
  const fam = specimenFor(st.week()).family;
  const badge = specimenBadge(fam);
  if (!s.badges.includes(badge)) s.badges.push(badge);
  st.markDirty();
  st.addResearch(specimenResearch());
  this.payout(specimenReward(st.incomePerSec()));
}
```

For orders:
```ts
weeklyClaimOrder(i: number) {
  const st = this.state;
  const o = st.d.orders;
  const def = o.list[i];
  if (!def || !o.done[i] || o.claimed[i]) return;
  o.claimed[i] = true;
  o.served++;
  st.markDirty();
  st.addResearch(def.research);
  // 50% chance extra part spawned
  ...
  this.payout(orderReward(def.tier, st.incomePerSec()));
}
```

Wait, does orders have a `part` field for extra part on completion? Yes `part?`. The orderCard doesn't mention it but let's honor it: if def.part, spawn it on the belt.

Now `payout` also calls Audio.coin(). Fine.

Also need imports in GameScene: ULTIMATE_BADGE, ULTIMATE_GOALS, ultimateCoins, ultimateResearch, weeklyBonus, weeklyResearch, weeklyReward from weekly; orderReward from orders; specimenBadge, specimenFor, specimenResearch, specimenReward from specimen. And WeeklyModal from modals.

Also Hud needs a weekly button. Let me add to HudHandlers: `weekly: () => void; weeklyReady: () => boolean;` and a weekly button + badge.

Then GameScene passes weekly: () => this.openWeekly(), weeklyReady: () => this.state.weeklyReady().

And Hud.update sets weeklyBadge visible from handlers.weeklyReady().

Now, HUD layout for the weekly button. Let me think about placement:

Portrait: row 2 currently daily (344) then boost (300) if ads. Add weekly after boost (or where boost would be if no ads). At 1080 width: daily spans 20..364; boost spans 388..688 (dailyX+dailyW/2+24 = 20+172+24=216 center? wait let me recompute).

portrait: dailyW=344, dailyX = mx + dailyW/2 = 20+172 = 192. So daily spans 20..364. boost: center = dailyX + dailyW/2 + 24 + bw/2 = 192+172+24+150 = 538 → spans 388..688. Then weekly could be center = 688+24+ weeklyW/2. If weeklyW = 300 → center 688+24+150=862 → spans 712..1012. Fits (< 1080). 

But wait, row 1 in portrait: money panel (20..420), and settings/dex/upgrades on right: x=1080-20=1060; rb=132..148. settings center 1060-rb/2. With rb=148 → center 986, spans 912..1060. dex center 986-162=824, spans 750..898. upgrades uw=224, center 824-162-112=550, spans 438..662. money ends 420. Gap ok. So row1 is fine; row2 has daily+boost+weekly. Good, portrait works.

Landscape: need to fit weekly. Let's compute with rb=122 (desktop/typical), uw=300, daily=300, boost=250:
Right cluster from 1900: settings 1778..1900; dex 1640..1762; upgrades 1324..1624; daily 1008..1308; boost 742..992.
Add weekly (round 122) — say between upgrades and daily: insert after upgrades. Then daily shifts left by 138: daily 870..1170, boost 604..854. Cluster starts at 604, money panel ends 650 → OVERLAP.

Hmm. Alternatively add weekly as a wide button like daily (300): inserting 316 → boost 426..676 → overlaps money (650).

Alternatively place weekly NOT in the cluster but somewhere else in landscape. In landscape, below the HUD on the far left is the fusion panel at x=26,y=354. The belt is at y=250 across full width. Hmm.

What about placing the weekly button under the money panel on the left in landscape, e.g., at (mx, y+bh+12) like a second row? Landscape belt at y=250; row1 buttons centered at y≈max(68, bh/2+10)=68 (rb=122 → 71). bh/2+10 = 71. So row1 spans 10..132. A second row at y=71+122+12=205 → spans 144..266 → belt at 250 → overlap. Hmm, tight. Could place at y ~ 180 → spans 119..241, just above belt 250. But the money panel is at 10..106 and the buttons row at 10..132; a second-row button at 119..241 would overlap row1 buttons (10..132) by 13px. Ugh.

Hmm. Landscape is genuinely cramped for another control.

Alternative: Reduce the money panel width in landscape so the cluster can include weekly. money mw=400 mx=250 → ends 650. If I change landscape mx to 20 (like portrait) and mw=380 → ends 400. Then cluster can start at 604 and money ends 400 → plenty of gap. But why is mx=250 in landscape? Let me check the background for top-left artwork.

Let me grep lab.ts for any top-left drawing.

Actually, hmm, wait: In landscape, the event pill is at `ex = mx + 160 = 250+160 = 410, ey=176`. So the event pill sits at x≈410, below the money panel. If I move money to mx=20, the event pill would move to 180. Fine.

Let me check why mx=250. Possibly because in landscape the background has a "FREAK FACTORY" sign in the top-left. Let me check lab.ts makeBackground.

Let me read lab.ts.

The background has pipes along the top (y=26 and y=64) spanning full width. That's why the HUD in landscape starts at mx=250 — probably just to clear... no, pipes span full width. The mx=250 in landscape is likely to leave room for the money panel and avoid the pipe joints at x=140+360k. Not critical.

OK. I'm going to take a step back and think about the best plan given the enormous scope and the fact that the build is broken.

Priority 1: Fix the build. Implement the weekly claim methods + wire openWeekly + rollover + HUD button.

For the HUD weekly button placement, I'll do:
- Portrait: row 2, after boost (or after daily if no ads).
- Landscape: insert into the right cluster.

And adjust money panel if collision. Let me just implement and verify with ff-landscape.mjs (extended to include the weekly button).

Actually, an even simpler and safer approach for landscape: make the weekly button a round icon button placed as the FIRST item of the right cluster (leftmost), i.e., to the left of boost. And reduce money panel width from 400 to 360 in landscape. Let's compute:
- cluster: settings(122)+16+dex(122)+16+upgrades(300)+16+daily(300)+16+boost(250)+16+weekly(122) = 122*3 + 300*2 + 250 + 16*5 = 366+850+80 = 1296. From 1900 → starts 604. money ends 250+360=610. Overlap 6px. Still.

Reduce money mw to 340 → ends 590 → gap 14. OK. Or reduce gap to 12: 122*3+850+12*5=366+850+60=1276 → starts 624 → money ends 610 → gap 14. 

Hmm, but on smaller landscape phones, minBox grows rb and bh → cluster grows. E.g., at 568×320, cs=0.296, minBox=ceil(46/0.296)=156. rb=156, bh=156. Cluster = 156*3 + 300*2 + 250 + 16*5 = 468+850+80=1398 → starts 502. money panel (mx=250, mw=340) ends 590 → overlap 88px! Bad.

So landscape on small phones can't fit another control in the top row. 

Hmm. So the weekly button must go elsewhere in landscape, or we accept it's not in the top bar.

Alternative for landscape: place a floating round weekly button in the lower-left area, e.g., near the fusion panel's bottom, or in the empty bottom-left. In landscape, layout: belt y=250, fusion panel at (26, 354) — FUSION_W=900, FUSION_H=700 → fusion spans y 354..1054, x 26..926 (scale 1). Pods at (width-PODS_W-26, 354) → PODS_W=930 → x 964..1894. So the middle-bottom is occupied. Height 1080. Fusion bottom 1054 → only 26px left. Hmm, no room.

Wait, FUSION_H=700? Then fusion spans 354..1054 in a 1080 canvas. That leaves 26px. So no room at the bottom.

Hmm, where's the empty space in landscape? The top-left below the money panel: money panel 10..106 at x 250..650. Below it, event pill at (410,176). The belt is at y=250. So between 106 and 250 on the left, there's the event pill region. Space is limited.

Hmm, actually what about the area left of the fusion panel? Fusion starts x=26. So no.

OK so in landscape there's genuinely no free space for another big control. 

Alternative: Reduce the top bar's existing controls to make room — e.g., make the "UPGRADES" and "DAILY GOALS" buttons smaller/narrower in landscape, or combine. That risks regressions.

Alternative: Use a SECOND top row in landscape but ABOVE the belt is only 250px. Row1 currently spans 10..132 (rb=122). Second row at y=132+gap → center 132+16+61=209 → spans 148..270 → overlaps belt at 250. Hmm. Could shift belt down? No.

Alternative: Since landscape has lots of width, put weekly at the far LEFT of the top bar (next to money panel), e.g., a round button at x≈mx-... Actually money panel starts at mx=250 in landscape. Left of it (x 20..250) is empty! A round button (122) at x ~ 30..152, y ~ 10..132 would fit there, above nothing. Let me verify: money panel spans 250..650. Left region 20..250 is free (the background pipes are decorative). So place a weekly round button at x=20..142ish. 

But wait — would that look odd? It's fine: a "WEEKLY" icon button at top-left. Actually the money panel was at mx=250 presumably to leave the top-left for... nothing. So a weekly button there is fine and uses otherwise-wasted space. 

Let me do that: landscape weekly button at top-left (round, with badge). Portrait: row 2 next to daily/boost.

Hmm, but a round icon button with a badge might be less discoverable than a labeled button. For landscape, I could make it a labeled button "WEEKLY" placed at top-left. Space 20..250 = 230 wide, enough for a labeled button (w=210, h=bh). Let me do a labeled button in landscape at top-left: x from 20, w=210, centered at 20+105=125.

Hmm, but at small landscape minBox=156 → bh=156 → button at y=156/2+10=88 → spans 10..166. Belt at 250. OK.

Width 210 vs the money panel starting at 250 → gap 40-... 20+210=230 < 250 ✓.

Actually, to be safe and consistent, let me make it a round button with an icon, so it's clearly a menu entry, with a badge. Round 122..156 diameter at x=20+rb/2. At minBox=156 → spans 20..176 < 250 ✓.

Hmm, discoverability of a round icon: I'll use the flask/trophy icon. Fine.

Hmm, actually — wait. Let me reconsider. There might be an even simpler approach that the codebase intends: maybe the daily HUD button should open a hub with both daily and weekly. But WeeklyModal is a separate Modal. I could add a small "WEEKLY" button inside the DailyModal footer... but then no HUD badge.

I think adding a landscape top-left button + portrait row-2 button is good. Let me go with round buttons for landscape (space-constrained) and a labeled button for portrait.

Hmm, actually for consistency and simplicity, let me just add ONE round weekly button in both orientations:
- Portrait: row 2, right after daily (or after boost). Round button next to the daily/boost row.
- Landscape: top-left.

Wait, in portrait row 2, daily is 344 wide (labeled) and boost 300. A round weekly button (132..148) after them: at 1080, boost ends ~688, weekly center 688+24+74=786 → spans 712..860. Fine.

But is a round button discoverable enough for a major system? The spec says weekly contracts is HIGH priority. Let me make portrait weekly a labeled button "WEEKLY" (w=344? too wide). Row 2: daily 344 + boost 300 + weekly 300 = 944 + gaps ~ 20+344+24+300+24+300 = 1012 < 1080 ✓. So labeled "WEEKLY" 300 wide fits in portrait! Great.

Landscape: labeled "WEEKLY" 210 wide at top-left.

Hmm, but the button sizes should be consistent. Let me keep it simple:
- Portrait: labeled Weekly button (300 wide, h=bh) placed after boost in row 2 (if boost exists) else after daily.
- Landscape: labeled Weekly button (210 wide, h=bh) at top-left (x=20).

Wait but if ads are unavailable (no boost), portrait row2 = daily + weekly. Fine.

Hmm, hold on. Actually, let me reconsider: is `adsAvailable` true in dev? Platform.available — in dev without CrazyGames SDK, probably false. So in the screenshots (dev), boost isn't shown. So the harness checks 6 panels... the report said "six HUD panels". With boost absent in dev, it's money+daily+settings+dex+upgrades+eventpill = 6. OK.

Alright. Let me now also consider: the harness ff-landscape.mjs checks for overlap among buttons. I'll need to add the weekly button to that harness. Let me look at ff-landscape.mjs.

Actually, let me first just implement and typecheck, then verify with harnesses.

Let me also check the `markDirty` method name in state.ts.

Let me grep.

Good, markDirty exists. Let me read state.ts 85-210 to understand refreshDaily and the constructor/load, and resyncClock, and where returnLoopRollover should be called.

I'll start by confirming the current state of the build and the files involved.

Build confirmed broken. Let me read the key files.

Now let me read the modal interface and state methods.

Now let me read the relevant state.ts methods and the GameApi interface + WeeklyModal.

Now let me read the WeeklyModal and the orders/specimen logic modules.

Let me read the HUD and check the transcript for planned wiring details.

The transcript confirms the previous session's plan. It also notes a discrepancy: the transcript's earlier plan used `weeklyClaimContract(id: string)` with ids, but the actual implemented `WeeklyModal`/`GameApi` uses index-based `weeklyClaimContract(i: number)`. The actual code files are what matter. Let me confirm from the state.ts (already read) — it has `weeklyCount`, `weeklyContracts`, etc. All done. The only missing piece is GameScene implementation.

Let me also check the transcript for the exact intended claim method implementations (lines ~6381-6460). Let me read that portion of the transcript.

Actually, the transcript's planned implementations may not match the final code files (which evolved). Better to implement based on the current code files. But let me check the transcript section around 6381 to understand the research/badge intent.

Let me read lines 6370-6470 of the transcript.

Good — this confirms the design intent. Note the actual code differs (index-based, `orders` module renamed from `customers`). But the concept is the same. Let me look further in the transcript for the HUD button plan and openWeekly plan.

Let me read lines 6470-6560.

This transcript goes into a lot of deliberation about HUD layout. Let me see the final decision. Let me continue reading.

This is very lengthy deliberation. Let me skip ahead to find the actual final decision. Let me search the transcript for what was actually implemented regarding the HUD (or if nothing was implemented). Let me grep for "JOBS" or the final HUD decision, e.g. "weekBtn" or "contracts btn". Actually the summary states Hud.ts currently has no weekly handler/button — so the HUD wiring was never done. The transcript is just deliberation.

Let me search for a later section where the implementation happened, e.g., search for "WeeklyModal" in transcript to find how openWeekly was wired.

Let me read the section 6866-6960 (final HUD decision) and 6960-7180 (implementation).

OK. The transcript is mostly planning deliberation and it seems the actual implementation of the HUD wiring/claim methods was never completed. The files (weekly.ts, orders.ts, specimen.ts, state.ts, modals.ts) are complete but GameScene was not wired.

Let me examine what the transcript says around 7058-7180 for GameScene implementation to see if there's a plan I should follow closely. But since files already have the final state, and the only missing piece is GameScene methods + HUD, let me just implement based on the current code.

Let me check what icons are available in uitex ICONS, and check the `Tabs`/`Button` API. Also check how `addResearch` is used and whether there's a research display. Also whether `specimen` badge push is needed.

Let me read uitex.ts (ICONS) and widgets.ts (Button/Tabs signatures) quickly, and check save.ts for the specimen/orders/weekly/research fields to make sure they exist.

Actually state.ts already uses `this.d.research`, `this.d.weekly`, `this.d.orders`, `this.d.specimen` — so save.ts is fine.

Let me check the icon names available. The modals use 'icon:trophy', 'icon:flask', 'icon:sell', 'icon:clipboard'? Let me grep ICONS.

I need to know which icon names exist. Let me list them by reading the ICONS keys quickly. Let me grep for the pattern `^  (\w+):` within uitex.ts ICONS block. Actually let me just read 320-450.

Available icons: belt, spawn, luck, mutation, income, bins, claw, night, book, wrench, gear, tv, music, sfx, flask, head, body, legs, close, trophy, sell, pod, storm, gift, share. No clipboard. So for a "WEEKLY"/jobs button I'll use... maybe 'icon:flask' or 'icon:trophy'. The modals WeeklyModal uses 'icon:trophy' for ultimate and 'icon:flask' for specimen. For the HUD button, a good choice could be 'icon:flask' (experiments/contracts). Actually maybe I should reuse an existing icon. Let me use 'icon:flask' for the JOBS/WEEKLY button? Hmm the daily uses gift. Let me use... I'll pick 'icon:trophy' since weekly contracts are goals. Actually 'icon:flask' feels more "lab/experiment". Either works.

Now, let me decide the HUD approach. Given the transcript's extensive deliberation and the constraint of not over-engineering, I'll take the pragmatic route and check the landscape/portrait harnesses to understand what's validated.

Actually, let me reconsider. Rather than making huge HUD layout changes, the simplest robust solution that satisfies the build and reachability: Add a compact round icon-only button for the weekly hub placed right after the daily button. Let me check the actual free space.

Portrait:
- rb = min(max(132, minBox), 148). minBox = cssTarget(scene,46). At 1080×1920 logical, viewport 390 → scale 0.361 → 46/0.361 = 127.4 → minBox 128. So rb = min(max(132,128),148) = 132. bh=132. y = 132/2+10 = 76.
- Row1: x=1080-20=1060. settings center 1060-66=994. x→1060-146=914. dex center 848. x→768. upgrades center 768-112=656. x→768-240=528. So row1: settings 928..1060, dex 782..914, upgrades 544..768. Money panel 20..420 y10..114.
- Row2: dailyW=344, dailyX = mx+172 = 192; dailyY = y+bh+12 = 76+132+12=220. So daily spans x 20..364, y 154..286. boost (if ads) at portraitX = dailyX+dailyW/2+24+bw/2 = 192+172+24+150=538 → spans 388..688.

So portrait row2 free area right of boost: if no boost, 364..1080 free (minus event pill 710..990 y 161..231). If boost present, 688..1080 free.

A round button rb=132: I can place it in row2 after daily/boost. If no boost: place at x ~ 412 (spans 346..478). If boost present: place after boost at x ~ 712 → spans 646..778 → overlaps event pill (710..990)? 646..778 vs 710..990 → overlap 710..778. Hmm.

To keep it simple and robust: place the weekly round button on **row1** to the left of the SHOP button. Row1 leftmost currently 544. Money panel ends 420. Space 420..544 = 124 < 132+gap. Tight, not enough.

Alternative: place the weekly round button **left of daily on row2**? Daily is at x 20..364. Left of that is x<20, no.

Hmm. OK. Given all the constraints, maybe the cleanest is actually to reposition the event pill to avoid the row2 right area, and put the weekly button at the right end of row2. Let me relocate the portrait event pill to below the money panel? It's only visible during events. Actually, let's reconsider: the event pill is at (width-230, 196) = (850, 196). If I move it to y=196 but x centered at width/2=540? Then it spans 400..680, y 161..231. Row1 upgrades button spans 544..768 y 10..142 (y-center 76, h 132 → 10..142). Event pill 400..680 x, y161..231 → no vertical overlap with row1 (row1 bottom 142 < 161). Row2 daily 20..364 → no overlap with 400..680. boost 388..688 → overlaps 400..680! So if boost present, event pill overlaps boost.

Ugh, the boost button is the annoyance.

Let me step back and think about the simplest thing that works well: The event pill is only shown during storms/rush. The weekly button must never overlap other HUD elements. 

Proposal: Put the weekly button in row2, and place it BEFORE daily would conflict with money panel? no.

Actually — new idea: put the weekly hub button at the **bottom-left corner** of the screen (portrait) and **bottom-left** (landscape), where there's typically free space? In portrait, pods are at y=1170, PODS_W centered. PODS_W? Let me check. The bottom area below pods might be free. But safety-area concerns.

Hmm, this is getting heavy. Let me just look at how much free space and find the harness that validates HUD.

Actually, let me reconsider priorities. The user said "continue working". The blocker is the build. The most important deliverable is a green build with the feature reachable. I'll implement:

1. The 5 claim methods (fixes build).
2. `openWeekly()` in GameScene.
3. A HUD button + handler.
4. Call `returnLoopRollover()` in create() and onReturn().
5. A badge on the button showing weeklyReady().

For the HUD button placement, I'll add it as a compact button and verify with the existing preview harness (ff-landscape.mjs / ff-portrait.mjs) which likely checks overlaps. Let me check the preview harnesses.

Let me list the preview folder.

Let me check the panel/belt dimensions to find free HUD space.

The landscape harness checks HUD buttons don't overlap and are above belt. Adding a new button means I should add it to the harness. But this is verification; let me focus on implementation.

I now understand: PODS_W=930, PODS_H=700. In landscape pods at x=width-PODS_W-26, y=354 → bottom = 354+700=1054. Screen height 1080. So no bottom space in landscape.

Portrait: pods at x=(1080-930)/2=75, y=1170 → bottom 1870. Screen 1920. Little space below.

Belt landscape at y=250; fusion/pods at y=354.

OK. Let me now just decide and implement a clean HUD. Given the extensive deliberation, I'll implement the following:

**Add the weekly button as an icon-only ROUND button in row1, positioned left of the SHOP button, and shrink the SHOP button width to make room.**

Portrait row1 currently: settings(132 round), dex(132 round), SHOP(224). Total from right = 1060-20=1040 start... leftmost 544. Money panel ends 420. Available between 420 and 544 = 124. A round 132 button + 16 gap = 148 > 124. Not enough. Shrink SHOP to 200 → 200+16 = 216 to shift... let me compute: HUD rightmost x=1060. settings 132 (994 center), gap 14 → x=914 next (dex center 848). gap 14 → x=768. SHOP center 768-100=668 (w200 → 568..768). gap 14 → x=568 (week center 568-66=502 → 436..568). Leftmost 436 > 420 ✓. Very tight (16px). Hmm, and SHOP label "SHOP" fits in 200? Maybe.

That's too tight and risks money panel overlap on the money side because panel is x20..420 and week at 436 → 16px gap. Acceptable-ish but ugly on the smallest phones? Actually logical coordinates are fixed 1080 wide regardless of device, so it's deterministic. 16px is fine.

But wait — in portrait, is SHOP's uw 224 already computed? In Hud.ts line 65: `const uw = portrait ? 224 : 300;`. So I'd change portrait uw to 200.

Hmm, but actually, adding to row1 pushes things. Let me reconsider: maybe simplest is a different approach — **put the weekly button on row2 to the right of DAILY and move BOOST to row1's freed space**? No.

Alternatively — and this might be cleanest and least invasive: **Extend the DAILY modal to include the weekly hub as additional tabs**, renaming the daily button to "GOALS". But the transcript already decided on a separate WeeklyModal, and modals.ts already has WeeklyModal created as a separate class. I could open WeeklyModal from a button.

Hmm, wait — maybe simplest of all: since the DailyModal button exists and there's a second row, I can place the WEEKLY button **in row2, between DAILY and the right side, and relocate the BOOST button into row1 or make boost round**.

Let me just go with the row1 round-button approach and shrink SHOP. Let me verify: with portrait uw=200 and rb=132:
- x=1060; settings center 994 (928..1060); x→1060-146=914; dex center 848 (782..914); x→768; SHOP center 768-100=668 (568..768); x→768-216=552; weekly center 552-66=486 (420..552). Leftmost 420 = money panel right edge 420. Exactly touching! Overlap check uses strict `<` so touching at exactly 420 → a.l=420, b.r=420 → 420<420 false → no overlap. But that's razor-thin and fragile. Let me reduce SHOP to 190 and rb stays 132: SHOP center 768-95=673 (578..768); x→768-190-16=562; weekly center 562-66=496 (430..562). 10px gap from money panel. OK.

Hmm, but reducing SHOP label width might clip "SHOP". The Button uses label with size 30 and icon. Width 190 with icon 58 + text... might be tight. Risky.

Let me step back and think about what's truly minimal risk and clean. 

**Alternative: place the weekly button in row2 (portrait) to the right of DAILY, and place BOOST in row2 to the right of weekly; then move the event pill to y=196 but shifted left to x where it won't overlap row2 buttons... ** no.

Hmm, actually wait. Let me reconsider the event pill overlap concern: the event pill only appears during events. But the harness checks overlaps only for buttons (it doesn't include the event pill). So the event pill overlap wouldn't fail the harness. But visually it matters.

Let me look at whether there's a smarter place: In portrait, the region x 688..1080, y 154..286 (row2 right) — event pill occupies y161..231 there. But below the event pill (y 231..286) is free, and to the right of it too. But buttons are 132-148 tall so they'd span into the pill region.

OK you know what? Let me just MOVE the event pill in portrait to the **bottom-center**, e.g., y = 1120 (just above pods at 1170)? That area (x center, y 1120) — what's there in portrait? beltY=330, fusion at y=450 (FUSION_H?), pods at 1170. Between fusion bottom and pods top there might be space. Actually let me check FUSION_H. Hmm.

This is getting too deep. Let me make a pragmatic decision: I'll implement the weekly button in row2 of portrait **to the right of DAILY**, and when the ads boost button is present, place the weekly button **to the right of the boost button**. Then reposition the portrait event pill to `(width/2, y)` where it's placed at y = 196 but... 

Ugh. Actually, let me reconsider: The cleanest and most robust solution given all constraints is to **put the weekly button in row1 for landscape and row1 for portrait by making all HUD buttons slightly more compact**, OR accept a two-row HUD in landscape.

Let me look at landscape numbers with ads ON (boost present) and add a round weekly button (rb=122):
Current landscape: settings 122, dex 122, SHOP 300, DAILY 300, BOOST 250. From right x=1900: settings(1839), x→1762; dex(1701), x→1624; SHOP(1474, spans1324..1624), x→1308; DAILY(1158, 1008..1308), x→992; BOOST(867, 742..992). Money panel 250..650.
Add weekly round 122: place after daily (before boost): weekly center = 992-61=931 (870..992); x→992-138=854; boost center=854-125=729 (604..854) → overlaps money panel (ends 650): 604<650 overlap! 
Place weekly after boost: boost(867,742..992); weekly center=742-16-61=665 (604..726) → 604 < 650 overlap. Same.
So ads-on landscape can't fit a 5th button in row1. Confirmed.

Therefore for landscape with ads, I MUST use a second row or reposition boost.

Decision: **Move BOOST to a second row in landscape** at y=176 (safe, same as event pill). And in portrait, move BOOST to... row2 right but that's where I want weekly. Hmm.

New unified approach: Put WEEKLY in row1 (portrait and landscape), and BOOST on row2 (portrait: row2 left area? but DAILY is row2 left...). 

Hold on. Let me reconsider portrait: row2 currently has DAILY (left) + BOOST (if ads). If I put WEEKLY in row1 (with shrunk SHOP), then row2 keeps DAILY + BOOST as-is. That works! And landscape: put WEEKLY in row1, move BOOST to row2 at y=176. 

So:
- Portrait: row1 = settings, dex, SHOP(shrunk), WEEKLY(round). row2 = DAILY, BOOST (unchanged). Event pill unchanged (no overlap with row1 since event pill is at y161..231 and row1 ends at y142... wait row1 y-center 76, h 132 → 10..142. Event pill 161..231 → no overlap ✓).
- Landscape: row1 = settings, dex, SHOP, DAILY, WEEKLY(round). BOOST → row2 at y≈176. 

For portrait row1 fitting: need SHOP shrunk. Let me compute with weekly round rb=132 and SHOP uw_portrait=190:
x=1060; settings 928..1060; x=914; dex 782..914; x=768; SHOP center 768-95=673 → 578..768; x=768-190-16=562; weekly center 562-66=496 → 430..562. Money panel 20..420. Gap 430-420=10. OK (no overlap).

Is SHOP label OK at 190 wide? Let me check Button layout. Button with icon + label: it centers them. A 190-wide, 132-tall button with icon 58 and label "SHOP" size 30 → likely fits (icon+text ~ 58+8+~90=156 < 190). Probably fine. Let me verify Button implementation to be safe.

For landscape row1 fitting with weekly round (rb=122) and NO boost:
x=1900; settings 1839(1778..1900); x→1762; dex 1701(1640..1762); x→1624; SHOP 1474(1324..1624); x→1308; DAILY 1158(1008..1308); x→992; weekly 931(870..992). Money panel 250..650. Gap 870-650=220 ✓.
With boost moved to row2, row1 fits.

Landscape boost on row2: place at (mx + 460, 176)? mx=250 → 710 center, boost 250 → 585..835, y 141..211. Event pill landscape at (mx+160=410, 176) → 270..550, y141..211. No overlap (550<585) ✓. Belt at y=250; row2 bottom 211 < 250 ✓. Fusion panel at x=26,y=354, pods at right. Fine.

Hmm wait, but in landscape the money panel is at y10..106 (mx=250). BOOST at y141..211 is below it, fine.

For portrait, BOOST stays at row2 right (388..688), unchanged.

Now, is the weekly round button in landscape at 870..992 overlapping the event pill? Event pill landscape 270..550 → no. ✓.

Great, this plan works! Let me also double check portrait row1 with weekly: event pill portrait at (width-230=850, 196) → 710..990, y 161..231. Row1 buttons y 10..142 → no overlap. Row2 daily 20..364 y154..286; boost 388..688 y154..286. Event pill 710..990 y161..231 → no overlap with daily/boost ✓ (688 < 710).

So the only change to existing layout is: portrait SHOP uw 224→190 and add weekly buttons; landscape move boost to row2.

Hmm, actually moving boost to row2 in landscape is a real change but justified.

Wait, but does the money panel in portrait extend to 420? mx=20, mw=400 → 20..420. Yes.

Actually, let me reconsider whether I even need to shrink SHOP. With uw=224 portrait: SHOP center 768-112=656 (544..768); x→768-240=528; weekly center 528-66=462 (396..528). Money panel ends 420 → 396 < 420 → OVERLAP of 24px. So yes need to shrink SHOP to ≤200.

With uw=200: weekly 430..562, 10px gap. Good.

Alternatively, make the weekly button round with rb=132 but reduce... no, shrinking SHOP is fine.

Hmm, actually, is there a risk SHOP text clips at 200? Let me check the Button class to see how it lays out icon+label. Let me read widgets.ts Button.

Button layout: for a non-round button with icon+label, icon at x=-w/2+is/2+18, label at x=is/2 where is=iconSize+12. So label extends from is/2 rightward from center. For SHOP w=200, iconSize=58: ix = -100+29+18 = -53; label at x = (58+12)/2 = 35, size 30. Text "SHOP" at size 30 is ~ 4 chars * ~19 = 76px wide, centered at 35 → extends 35-38=-3 to 35+38=73. Right edge of button is +100. So fits. Left: icon at -53 with size 58 → -82..-24, button left -100. OK fits. Good, 200 works.

Now the weekly button. I'll add it as a round button with an icon. Which icon? Let me use 'icon:flask' (experiments/lab) — fits "factory experiments". Or 'icon:trophy'. The DailyModal uses gift. Hmm, the weekly hub is "WEEKLY CONTRACTS" with tabs contracts/orders/specimen. A clipboard-like icon isn't available. 'icon:flask' is good for "experiments". Let me use 'icon:flask'.

Now let me also add the badge for weekly ready.

Let me now write the Hud changes:
1. HudHandlers: add `weekly: () => void; weeklyReady: () => boolean;`
2. Add `weeklyBtn: Button; weeklyBadge: Phaser.GameObjects.Container;`
3. In constructor: create the weekly round button in row1 (portrait) / row1 (landscape) with the layout adjustments.
4. update(): set weeklyBadge visible.

Let me carefully restructure the Hud constructor's x computation. Currently:
```
let x = width - 20;
const y = portrait ? rb / 2 + 10 : Math.max(68, bh / 2 + 10);
this.settingsBtn = ... (x - rb/2)
x -= rstep;
this.dexBtn = ...
x -= rstep;
this.upgradesBtn = ... (x - uw/2)
x -= uw + 16;
... add buttons
... badges
// daily
const dailyW = portrait ? 344 : 300;
...
const dailyX = portrait ? mx + dailyW/2 : x - dailyW/2;
const dailyY = portrait ? y + bh + 12 : y;
this.dailyBtn = ...
this.add(dailyBtn); dailyBadge...
if (!portrait) x -= dailyW + 16;
// boost
if (adsAvailable) { boost at portrait ? dailyX+dailyW/2+24+bw/2 : x - bw/2, portrait ? dailyY : y }
```

I need to:
- Insert weekly button into row1 BEFORE the SHOP button (so it's to the left of SHOP). But `x` decrements. The sequence currently: settings, dex, SHOP. If I add weekly between dex and SHOP, then order becomes settings, dex, weekly, SHOP from right. Hmm, I'd prefer settings, dex, SHOP, weekly (weekly leftmost). Let me add weekly after the SHOP (`x -= uw+16` then weekly at x - rb/2). That makes weekly leftmost in row1. Good.
- But then `x` after weekly = x - rstep, used later for daily? In portrait, daily uses mx-based x (not `x`), so no effect. In landscape, daily uses `x - dailyW/2`, so I must add weekly AFTER daily in landscape, or account for it.

Hmm. Let me restructure: In portrait, weekly goes in row1 after SHOP. In landscape, weekly goes in row1 after DAILY (i.e., after the `x -= dailyW + 16` step), before boost. And boost moves to row2.

So:
- Portrait: add weekly button right after upgradesBtn (using x). Then daily/boost unchanged (daily uses mx).
- Landscape: add weekly button after daily's `x -= dailyW + 16`, and place boost on row2.

This means the weekly button's position depends on orientation. Let me handle it with branches.

Let me write it clearly:

After creating upgrades button and `x -= uw + 16;` and adding [settings, dex, upgrades]:

For portrait, also add weekly here:
```
if (portrait) {
  this.weeklyBtn = new Button(scene, x - rb/2, y, {...round, icon flask});
  this.add(this.weeklyBtn);
  this.weeklyBadge = this.makeBadge(...);
  x -= rstep;
}
```
Wait, but this needs to be added to the `this.add([...])` or separately. Let me just add separately.

Hmm, but the current code does `this.add([this.settingsBtn, this.dexBtn, this.upgradesBtn]);` then badges. I'll insert the portrait weekly creation after that.

Then daily section: `if (!portrait) x -= dailyW + 16;` — after this, for landscape create weekly at x - rb/2. Then boost.

Let me restructure boost: 
- portrait: boost stays as-is (row2).
- landscape: boost goes to row2 at a computed position.

Let me now compute portrait boost position — currently `portrait ? dailyX + dailyW / 2 + 24 + bw / 2 : ...`. dailyX=192, dailyW=344 → 192+172+24+150=238+150=538. spans 388..688. Keep.

Landscape boost: `(mx + 460, 176)`. mx=250 → 710. Let me use `(mx + 470, 176)` → 720 → 595..845. Event pill 270..550. gap 45. Good.

Hmm wait, actually let me double-check: in landscape, is there anything at x 595..845, y 141..211? The belt spans full width at y=250. Fusion panel at x=26 (left), pods at x = width-930-26 = 964 (right). So center is empty. ✓.

Now, the weekly round button in landscape: after daily, x = 992 (computed earlier). weekly center = 992 - 61 = 931 → spans 870..992. ✓.

But wait — I need landscape weekly to also come before computing... boost no longer uses `x` in landscape (moved to row2 fixed pos), so fine.

Now let me also handle: in landscape, `if (!portrait) x -= dailyW + 16;` — I'll add weekly after this line.

Let me now write the Hud code. Let me re-read the exact constructor section to edit precisely (lines 62-113).

Also I realize: the weekly button needs a badge, and update() must show it. Let me add `weeklyBadge`.

Now for GameScene:
- Add `openWeekly()`:
```
private openWeekly() {
  if (Modal.anyOpen) return;
  new WeeklyModal(this);
}
```
- Import WeeklyModal in GameScene (currently imports DailyModal, DexModal, GameApi, OfflineModal, PodModal, RevealModal, SettingsModal, UpgradesModal). Add WeeklyModal.
- Add HudHandlers weekly + weeklyReady in create(): `weekly: () => this.openWeekly(), weeklyReady: () => this.state.weeklyReady(),`
- Add the 5 claim methods.
- Call `this.state.returnLoopRollover()` in create() (after dailyRollover) and in onReturn().

Let me write the claim methods:

```ts
// ====================================================================== weekly hub
private openWeekly() {
  if (Modal.anyOpen) return;
  new WeeklyModal(this);
}

weeklyClaimContract(i: number) {
  const st = this.state;
  const w = st.d.weekly;
  const cs = st.weeklyContracts();
  const c = cs[i];
  if (!c || w.claimed[i] || w.prog[i] < c.target) return;
  w.claimed[i] = true;
  st.markDirty();
  st.addResearch(weeklyResearch(c.tier));
  Audio.fanfare();
  this.payout(weeklyReward(c.tier, st.incomePerSec()));
}

weeklyClaimBonus() {
  const st = this.state;
  const w = st.d.weekly;
  if (!w.claimed.every(Boolean) || w.bonusClaimed) return;
  w.bonusClaimed = true;
  st.markDirty();
  this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 60);
  Audio.fanfare();
  this.payout(weeklyBonus(st.incomePerSec()));
}

weeklyClaimUltimate() {
  const st = this.state;
  const w = st.d.weekly;
  const done = w.ultProg.every((v, i) => v >= ULTIMATE_GOALS[i].target);
  if (!done || w.ultClaimed) return;
  w.ultClaimed = true;
  w.ultDone++;
  if (!w.badges.includes(ULTIMATE_BADGE)) w.badges.push(ULTIMATE_BADGE);
  st.markDirty();
  st.addResearch(ultimateResearch());
  this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 80);
  Audio.fanfare();
  this.payout(ultimateCoins(st.incomePerSec()));
}

weeklyClaimOrder(i: number) {
  const st = this.state;
  const o = st.d.orders;
  const def = o.list[i];
  if (!def || !o.done[i] || o.claimed[i]) return;
  o.claimed[i] = true;
  o.served++;
  st.markDirty();
  st.addResearch(def.research);
  if (def.part) {
    const p = PART_BY_ID[def.part];
    if (p) this.belt.spawn(p.slot, p);
  }
  this.pods.refresh();
  this.payout(orderReward(def.tier, st.incomePerSec()));
}

weeklyClaimSpecimen() {
  const st = this.state;
  const s = st.d.specimen;
  if (!s.solved || s.claimed) return;
  s.claimed = true;
  const fam = specimenFor(st.week()).family;
  const badge = specimenBadge(fam);
  if (!s.badges.includes(badge)) s.badges.push(badge);
  st.markDirty();
  st.addResearch(specimenResearch());
  this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 60);
  Audio.fanfare();
  this.payout(specimenReward(st.incomePerSec()));
}
```

Need imports in GameScene: from '../game/weekly' import { ULTIMATE_BADGE, ULTIMATE_GOALS, ultimateCoins, ultimateResearch, weeklyBonus, weeklyResearch, weeklyReward }; from '../game/orders' import { orderReward }; from '../game/specimen' import { specimenBadge, specimenFor, specimenResearch, specimenReward }.

Wait, PART_BY_ID is already imported in GameScene. Good. `this.belt.spawn(slot, def)` — signature? Let me check Belt.spawn. In debug: `this.belt.spawn(PART_BY_ID[id].slot, PART_BY_ID[id], shiny)`. So spawn(slot, partDef, shiny?). Good.

`this.pods.refresh()` exists. Good.

Also `addResearch` emits 'research'; no listener needed.

Now let me verify `state.d.weekly` type is WeeklySave and `w.ultProg` etc. Yes.

Now `returnLoopRollover`: add in create after `const newDay = this.state.dailyRollover();`:
```
const roll = this.state.returnLoopRollover();
const newDay = ... 
```
Actually dailyRollover returns newDay. Let me keep it:
```
const newDay = this.state.dailyRollover();
this.state.returnLoopRollover();
```
And in onReturn: currently `this.maybeOpenDaily(this.state.dailyRollover());`. Add `this.state.returnLoopRollover();` before/after. And maybe offer weekly hub on new week? The transcript mentioned maybeOpenWeekly? Not implemented. Let me keep minimal: just roll over. But it'd be nice to offer the weekly hub when weeklyReady on new week. However, to keep scope minimal and avoid extra UI complexity, I'll just call returnLoopRollover. Actually, offering the hub is a nice touch and matches daily pattern. But "do what's asked, nothing more". The task is to continue the interrupted work — which included a full weekly hub. Offering it on new week is reasonable but optional. Let me add a `maybeOpenWeekly(newWeek)` mirroring maybeOpenDaily, since it improves discoverability and matches the design. Hmm, but risk: both daily and weekly modal opening at once. Let me keep it simple: after daily rollover, call returnLoopRollover and if newWeek, offer weekly via delayed call guarded by Modal.anyOpen. Actually maybeOpenDaily already guards. Two delayed calls both guarding Modal.anyOpen at 700ms — could conflict (both open). To be safe, I'll skip auto-open for weekly and just roll over. The HUD badge will draw attention.

Hmm, but actually the daily one is `this.maybeOpenDaily(newDay)` with 700ms delay. If I also do weekly at 700ms, race. I'll just not auto-open weekly. Good — minimal.

Now the returnLoopRollover return includes newWeek and newDay. dailyRollover already handles day. Actually returnLoopRollover also calls syncOrders with day (the orders system). And dailyRollover handles the daily hub. So both needed.

Wait — does `dailyRollover` also sync orders? Let me check. The summary said orders/specimen need returnLoopRollover. Let me check dailyRollover in state.ts.

Let me grep dailyRollover.

Now I'll implement the fix. Starting with GameScene imports.

Now wire the rollover and HUD handlers in `create()`.

Now update onReturn() to call returnLoopRollover. Let me look at the onReturn code around line 930.

Currently:
```
private onReturn() {
    if (!this.hiddenAt) return;
    const away = Date.now() - this.hiddenAt;
    const since = this.hiddenAt;
    this.hiddenAt = 0;
    this.state.resyncClock();
    this.maybeOpenDaily(this.state.dailyRollover());
    ...
```
Add `this.state.returnLoopRollover();`.

Now add the weekly hub opener and the five claim methods.

Now update the HUD to add the weekly button and badge.

Now the constructor. I need to modify:
- `const uw = portrait ? 224 : 300;` → `const uw = portrait ? 200 : 300;`
- Insert the weekly button creation. Let me restructure the section.

Current code lines (after edits, shifted). Let me re-read the constructor region 60-140 to edit precisely.

Now let me make the edits:

1. uw portrait 224 → 200.
2. Add portrait weekly button after the row1 buttons block (after line 78-80).
3. Add landscape weekly button after line 100.
4. Move landscape boost to row2.

Let me edit each.

Edit A: uw.
Edit B: after `this.dexBadge = ...` add portrait weekly.
Edit C: after `if (!portrait) x -= dailyW + 16;` add landscape weekly.
Edit D: boost position.

For the weekly button, label: portrait round icon-only, landscape round icon-only. Use icon 'icon:flask'. Color: something distinct — maybe 0x4fb2ff (blue) or 0xff6ad5. Let me use 0x4fb2ff (blue) to differ from daily orange and dex purple. Actually 'icon:flask' is green-ish; a blue button works.

Badge position: `weeklyBtn.x + rb * 0.31, y - rb/2 + 8` similar to dexBadge (for round). But for landscape, weekly y = y. For portrait weekly y = y (row1). Good, both row1.

Let me write the edits.

Edit B (portrait weekly):
```
    this.badge = this.makeBadge(this.upgradesBtn.x + uw / 2 - 12, y - bh / 2 + 8);
    this.dexBadge = this.makeBadge(this.dexBtn.x + rb * 0.31, y - rb / 2 + 8);
    // weekly contracts: a compact round button at the left end of the top row on
    // phones (the second row is taken by the daily hub and the ad boost)
    if (portrait) {
      this.weeklyBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: 0x4fb2ff, icon: 'icon:flask', iconSize: Math.round(rb * 0.62), onClick: h.weekly });
      this.add(this.weeklyBtn);
      this.weeklyBadge = this.makeBadge(this.weeklyBtn.x + rb * 0.31, y - rb / 2 + 8);
      x -= rstep;
    }
```
But TypeScript: weeklyBtn is declared non-optional; assigning only in a branch means definite assignment might complain. In landscape I assign it later. Both branches assign, so within constructor it's fine? TS checks `this.weeklyBtn` assigned in all code paths? For class properties with strict property initialization, TS requires assignment in constructor OR definite assignment assertion. Since I assign in both branches (`if (portrait) {...}` and later `if (!portrait) {...}`), TS's control-flow analysis of constructor should accept it (it tracks assignments across branches). Actually TS does allow this if it can prove assignment at end. With two mutually exclusive ifs, TS may not be able to prove... Actually TS is generally able to handle `if (cond) { x = a } else { x = b }` but not two separate `if (cond)` / `if (!cond)`. Let me instead use a single if/else structure, or use definite assignment `weeklyBtn!: Button`. Simpler: declare `weeklyBtn!: Button;` with `!`. But I already declared it as `weeklyBtn: Button;`. Let me change to `weeklyBtn!: Button;`.

Hmm, but badge `weeklyBadge: Phaser.GameObjects.Container;` also. Let me make both definite-assigned with `!`. Actually `badge`, `dexBadge`, `dailyBadge` are declared without `!` and assigned once in constructor — fine. For weekly, use `!`.

Let me update the field declarations to use `!`.

Edit C (landscape weekly): after `if (!portrait) x -= dailyW + 16;`:
```
    if (!portrait) {
      this.weeklyBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: 0x4fb2ff, icon: 'icon:flask', iconSize: Math.round(rb * 0.62), onClick: h.weekly });
      this.add(this.weeklyBtn);
      this.weeklyBadge = this.makeBadge(this.weeklyBtn.x + rb * 0.31, y - rb / 2 + 8);
      x -= rstep;
    }
```

Edit D (boost): 
```
    if (adsAvailable) {
      const bw = portrait ? 300 : 250;
      // portrait: third control on the second row; landscape: a second row under
      // the money panel, since the top row is full once the weekly button is added
      const boostX = portrait ? dailyX + dailyW / 2 + 24 + bw / 2 : mx + 470;
      const boostY = portrait ? dailyY : 176;
      this.boostBtn = new Button(scene, boostX, boostY, {...});
      this.add(this.boostBtn);
    }
```

Wait, landscape boost at (mx+470, 176) = (720, 176) → spans 595..845, y 141..211. Good.

Now, one concern: in landscape, the weekly button at x - rb/2 where x = 992 → 931 center, spans 870..992. But wait: after `x -= dailyW + 16`, x = 992 (computed). Then weekly center = 992 - 61 = 931. Good.

Now let me also verify: portrait uw=200 changes SHOP width. The `x -= uw + 16` after SHOP → x = 768 - 200 - 16 = 552. Then portrait weekly center = 552 - 66 = 486, spans 420..552. Money panel ends 420. Gap 0! Overlap check strict: weekly.l = 420, money.r = 420 → 420 < 420 is false, no overlap. But exactly touching is ugly and the badge at weeklyBtn.x + rb*0.31 = 486+41 = 527, y - rb/2 + 8 = 76-66+8=18. Badge is a 16-radius circle → 511..543. Fine.

Hmm, 0px gap is risky if any rounding. Let me use uw portrait = 190 → x = 768-190-16 = 562; weekly center 496, spans 430..562. Gap 10px. Better. Does SHOP fit in 190? icon 58 + gap 12 = 70; label "SHOP" size 30 centered at 35 → width ~ 4*18=72 → right edge 35+36=71 < 95. Fits. Let me use 190.

Actually wait, the button's text origin: `txt(scene, is / 2, ..., label)`. txt default origin? Let me check theme.txt default originIdr. Typically txt centers. In Button, the label at x=is/2 (35) with default origin 0.5 → centered at 35. So text spans 35±36. For "SHOP" that's -1..71. Button half-width 95. Fits within.

Hmm, but for the icon+label to look centered, they use this offset. With narrower button it may look left-heavy but acceptable.

Let me set uw portrait = 190.

Actually, let me reconsider: maybe instead of shrinking SHOP, I could place the weekly button in portrait row2 and keep row1. Let me re-examine: portrait row2 = DAILY(344) at 20..364 + BOOST(300) at 388..688 (if ads). Free row2 space 688..1080 (but event pill 710..990). If no ads: free 364..1080. Place weekly round (132) in row2:
- no ads: center ~ 364+16+66 = 446 → 380..512. No overlap with event pill (710..990). ✓
- with ads: place after boost at 688+16+66=770 → 704..836 → overlaps event pill (710..990) ✗.

So with ads, row2 doesn't work either. Row1 with shrunk SHOP works for both. Let me go with row1 + uw=190.

Wait, actually, does the money panel really reach 420? mx=20, mw=400 → x from 20 to 420. Yes.

OK, uw portrait 190.

Hmm, but hold on: is `mx` portrait = 20? Line 50: `const mx = portrait ? 20 : 250;`. Yes.

Let me make the edits now.

Also, I should double check: The `x` variable after adding weekly in row1 (portrait) is used for... nothing else in portrait (daily uses mx). Fine.

Now let me also confirm the landscape: with uw=300 (unchanged) and adding weekly round:
x after SHOP: 1624 - 300 - 16 = 1308; daily center 1158; x -= 300+16 = 992; weekly center 931. ✓.

Now edits.

Now update the `update()` method to show the weekly badge. Currently line 170: `this.dailyBadge.setVisible(this.handlers.dailyReady());`. Add weeklyBadge.

Now let me typecheck.

Typecheck passes. Let me run the production build.

Build passes. Let me verify in-browser. First, let me look at an existing harness to model the verification.

Let me start the dev server to verify at runtime.

A dev server is already running on 5287. Let me write a weekly-hub verification harness.

Let me verify that the dev server is serving current code and run the harness. But first, I need to confirm the existing dev server (PID 9620) is serving this project on 5287. Let me quickly fetch the page to check it's alive. Actually I'll just run the harness; if it fails to connect, I'll know.

Let me run the harness.

Two layout issues to fix. Let me adjust the portrait SHOP button (icon-only round) and the landscape boost position.

I'll continue from where the previous session left off — verifying the Hud.ts layout fixes.

Typecheck is green. Now let me verify the dev server is running and run the harness.

Dev server is up. Now run the weekly verification harness.

Overlap changed to `weekly<->boost` in landscape. Let me read the current Hud.ts and the harness's overlap check.

Now let me look at the harness to understand what the overlap check computes. Let me read the ff-weekly.mjs harness.

Now I understand the geometry. Let me check the belt Y position for landscape to pick a safe boost Y.

belt.y for landscape = 250, portrait = 330.

So for landscape, controls must have bottom <= 250. boost at y=210 with bh=128 → bottom 274 > 250. That would fail belowBelt.

So boost can't go to y=210. Need boost bottom <= 250 → boostY <= 250 - bh/2 = 250-64 = 186 (land844). And boost top = boostY - 64. To clear weekly (bottom 138), need boostY - 64 > 138 → boostY > 202. Contradiction. So boost can't be both below the top row buttons and above the belt in the current x range (which overlaps weekly horizontally).

Therefore boost must be moved horizontally to clear weekly (x-wise), staying in its row at y=176 (bottom 240 <= 250 ✓).

So boost right edge <= weekly left (852) OR boost left edge >= weekly right (980). Since boost is the leftmost, put it to the left: boostX + bw/2 <= 852 → boostX <= 852 - 125 = 727. So boostX = mx + 470 = 720 → right edge 845. Gap 7.

But wait: does boost at 720 overlap money panel? money x 250..650, boost x 595..845; overlap 595..650. boost y 112..240; money y 10..106. No overlap. Good.

Hold on, but then why did the earlier run report `land844x390: HUD overlap boost<->money`? Let me reconsider — maybe earlier the boostY was different. Actually maybe earlier the money panel height in landscape was larger, or boost was at the top row y. Actually the summary said: "landscape boost moved from mx+470 to mx+560 (right edge = 250+560+125 = 935 > money panel right 650)". And the failure boost<->money was BEFORE that. So before, boost was at mx+470=720, spans 595..845, y=176 spans 112..240. That does NOT overlap money (250..650 x, 10..106 y)... 

Hmm, unless the money panel in landscape had a different y/height. Let me re-check: `panelTex(scene, mw, portrait ? 104 : 96, 'dark')` at y=10, origin 0. So bottom = 106. boost top at 176-64=112. Gap 6. So no overlap. So why did it fail?

Wait — maybe before the fix, boostY wasn't 176. Let me check git to see the diff. Actually, the summary says the fix changed `boostX` from mx+470 to mx+560. It doesn't mention boostY. So maybe boostY was already 176. Hmm.

Actually maybe in the earlier run, the money panel detection `h.list[0]` rect uses displayWidth. panelTex image at x=250 origin (0,0)? It's `setOrigin(0)` so originX=0, originY=0. rect helper: `l = o.x - w*(originX) = 250 - 0 = 250`. `r = 250+400=650`. `t = 10 - 0 = 10`, `b = 10+96=106`. So money rect 250..650 x, 10..106 y. boost 595..845, 112..240. No overlap. So the earlier "boost<->money" failure must have been with a different geometry — perhaps boost was in the TOP row (y = same as top bar). Possibly the earlier code had boost at the top row on the right. Hmm, but summary explicitly says boost moved from mx+470 to mx+560.

Wait, actually maybe the earlier failure was because in landscape the top row already had: settings, dex, upgrades(300 rect), daily(300), weekly, and THEN boost was placed... no.

Hmm, let me just look at git diff / history to be sure. Actually let me check git status/diff for Hud.ts.

Actually, it doesn't matter much. Let me just reason from the current state and fix so the harness passes.

Current state: boost at boostX = mx+560 = 810, spans 685..935, y 112..240.
- vs weekly spans 852..980 (land844), y 10..138: x overlap 852..935, y overlap 112..138 → OVERLAP. ✗
- vs money 250..650: no overlap ✓.

I need to remove weekly<->boost overlap. Move boost left so right edge < 852: boostX <= 727. Let's pick boostX = mx + 470 = 720 → spans 595..845. vs weekly left 852: gap 7 ✓. vs money: x overlap 595..650 but y no overlap ✓.

But for desktop1366: rb=122, rstep=138.
- x=1900. settings center 1900-61=1839 spans 1778..1900. x=1762.
- dex center 1762-61=1701 spans 1640..1762. x=1624.
- upgrades center 1624-150=1474 spans 1324..1624. x=1624-316=1308.
- daily center 1308-150=1158 spans 1008..1308. x=1308-316=992.
- weekly center 992-61=931 spans 870..992. x=931-138=793.
- boost at mx+470=720 spans 595..845. y = 176 spans 176-61=115 .. 237.
  - vs weekly 870..992: boost right 845 < 870 ✓.
  - vs money 250..650: x overlap 595..650, y: money 10..106, boost 115..237 → no overlap ✓.
  - belt.y=250: boost bottom 237 <= 250 ✓.

Wait, but there's also upgrades rect spans 1324..1624 in top row y center 71-2=69, bh=122 spans 8..130. daily spans 1008..1308. weekly 870..992. All top row. They don't overlap each other. Good. boost is on second row (y=176). Fine.

So changing boostX to mx+470 = 720 should fix both. But earlier that supposedly caused boost<->money. Let me double check by considering: maybe I'm wrong about money panel height. `panelTex(scene, mw, portrait ? 104 : 96, 'dark')` — the panel is created at (mx,10) with origin 0, height 96. But does panelTex add padding? The image displayHeight should be 96. OK.

Hmm, but the harness computes money rect from `h.list[0]`. h.list[0] is the panel image added first. Its displayHeight = 96 (landscape). t=10, b=106. Yes.

So boost at y=176, top=112 > 106. Fine.

But wait — maybe earlier the boost was at the same y as the top row (y=71ish) so it overlapped money. The summary might have imprecise detail. Let me just check git diff to be safe, then apply the fix.

Actually, let me reconsider: is there a risk that a 7px gap is too tight? The harness uses strict inequality `a.l < b.r && a.r > b.l`. Gap of 7 is fine.

But hold on — the numbers depend on rb. For land844, rb=128 (minBox=128). Let me double check minBox: cssTarget(scene,46) = ceil(46/screenScale). screenScale = rect.width/scale.width. On land844x390, cssScale reported = 0.361. But at HUD construction time, is the rect already correct? The harness reports weekly button logical 128 for land844, and rb for landscape = max(122, minBox) = max(122,128)=128. Consistent. Good.

Now for the 7px gap: boost right = 720+125 = 845; weekly left = 852. Actually weekly left = x - rb/2 - rb/2? No. weeklyBtn center = x - rb/2 where x=980, rb=128 → center = 980-64 = 916. Button rect: `w = displayWidth`. For a round Button, displayWidth — the Button container's displayWidth is computed from its children bounds. The Button bg is a roundTex image of size rb. In the harness, rect uses `o.displayWidth || o.width`. For a container, displayWidth is based on children. Probably ~rb. The reported logical weekly.w = 128. So left = center - w*originX. Container originX defaults to 0.5? Containers don't have originX (undefined) → `o.originX ?? 0.5` = 0.5. So l = 916 - 64 = 852. r = 980. Good.

So boost right 845 < 852. Gap 7 logical px = 7*0.361 = 2.5 css px. Tight but passes.

Hmm, that's uncomfortably tight. Better to give more margin. Alternative: reduce boost width or move it further left. But moving further left risks overlapping money panel? No, money panel is y 10..106 and boost y 112..240, never overlaps regardless of x. So we could move boost further left, even under the money panel. E.g., boostX = mx + 100 = 350 → spans 225..475. That's under the money panel horizontally but different row, so no overlap. Hmm, but visually a 2x cash button under the money panel on the left is fine.

Actually wait, but the event pill is at `mx + 160` = 410, y=176 in landscape! eventPill at ex=mx+160=410, ey=176. The pill is 280 wide centered at 410 → spans 270..550, y 176 center, 70 tall → 141..211. If boost is at 350 (spans 225..475, y112..240), it overlaps the event pill. But event pill is only visible during a storm; the harness computes overlaps for the listed items only (not eventPill). So harness wouldn't catch it. But visually we should avoid. Hmm.

Let me reconsider the event pill: ex = mx+160 = 410 for landscape, ey=176. And boost currently at 810. So event pill is at 410, boost at 810 — separate.

So I want boost to not overlap weekly (852..980) and ideally sit between event pill (right edge ~550) and weekly (852). So boostX in [550+125, 852-125] = [675, 727]. So 675..727. boostX=700 works: spans 575..825. Gap to weekly 852 = 27. Gap to event pill right 550 = 25. 

Hmm but wait, the event pill right edge: pill 280 wide centered at 410 → 270..550. Yes.

Let me pick boostX = mx + 450 = 700. spans 575..825. vs weekly 852 → gap 27 ✓. vs event pill 550 → gap 25 ✓. 

Actually, let me reconsider whether boost should be at a more natural position. Given the top bar occupies 250..1900, and the boost is a "watch ad" button, placing it at 700 (just right of the money panel) makes sense.

Hmm, but actually there's a subtlety: for desktop1366, weekly spans 870..992. boost at 700 spans 575..825 → gap to weekly 45 ✓. event pill for desktop: ex=mx+160=410, same. Boost 575..825 vs pill 270..550 → gap 25 ✓.

Good. Let me set boostX = mx + 450 for landscape.

Wait, but originally it was mx+470 which is basically the same (720 vs 700). The summary said mx+470 caused boost<->money. But per my math mx+470=720 → boost 595..845, money 250..650 → x overlap 595..650, y no overlap (boost 112..240, money 10..106). No overlap. So why the failure?

Unless... the money panel is taller. Let me actually verify by measuring. Hmm. Or maybe `h.list[0]` is not the panel. Let me check: in constructor, first `this.add(scene.add.image(...panel...))` — yes that's list[0]. But then `this.add(this.coin)` → list[1], then moneyText, incomeText. So h.list[0] = panel. Good.

Hmm, wait. Actually maybe the issue is the panel in landscape: `panelTex(scene, mw, portrait ? 104 : 96, 'dark')`. Hmm 96 tall. y from 10 to 106. 

Let me reconsider: maybe at the time of the earlier failure, boostY was different because the code was mid-edit. The summary says two edits were applied: (a) portrait upgrades icon-only, (b) boostX mx+470 → mx+560. Actually re-reading: "Changed the landscape boost position from mx + 470 to mx + 560". So before this edit boostX=mx+470 and the failure was boost<->money. After edit, boost<->money gone but weekly<->boost appeared.

So with boostX=mx+470=720, there WAS boost<->money overlap. That contradicts my math unless the boost Y was different before too. Hmm, OR the money panel width/height differs.

Wait — maybe I mis-assumed. Let me re-read: maybe before that edit, there was also a change to boostY. The summary says boostY = 176 currently. Hmm.

Actually, you know what — maybe the panelTex image's actual displayWidth/displayHeight isn't exactly the requested size (could include padding). Let me just empirically test by adding a quick measurement. Actually simpler: let me just make the change and run the harness; it reports overlaps precisely. But I'd rather pick values with good margin.

Let me instead take a robust approach: place boost so it clearly can't overlap either. Given the constraint analysis is sensitive, let me actually measure the current geometry via a quick puppeteer eval. That's the most reliable.

Actually, the harness already prints overlaps for the current state. Let me just write a tiny throwaway measurement script? That's extra work. Instead, let me just make a sensible change and re-run the harness (it prints all overlaps and belowBelt).

I'll change landscape boostX to `mx + 450` (=700) and keep boostY=176. Also I should double-check the y-overlap with money: boost top = 176 - bh/2. For land844 bh=128 → top=112. money bottom=106. OK 6px gap. For desktop bh=122 → top=115, money bottom 106, 9px gap. Fine.

Hmm, but if boost top is only 6px below money bottom, the harness overlap check for boost<->money: money b=106, boost t=112 → 112 < 106? No, 106 < 112 so no overlap. ✓.

But actually wait, I realize maybe the earlier "boost<->money" overlap was because boostY was in the TOP row before the earlier fix too. The summary's timeline is fuzzy. Whatever — let me just apply and verify empirically.

Actually, let me reconsider a cleaner design: Move boost to the far right of the second row? No, too many things.

Alternative cleaner design: In landscape, place boost in the second row aligned under the money panel's LEFT edge: boostX = mx + bw/2 = 250+125 = 375. spans 250..500. vs weekly 852 ✓ far. vs money: x overlap 250..500, y: money 10..106, boost 112..240 → no overlap ✓. vs event pill (410 center, 270..550, y141..211): boost 250..500 overlaps pill → both at different... they'd overlap. But pill is not checked. Still, visually bad.

So best is between pill and weekly. boostX = 700 (mx+450). Let me go with mx+450.

Hmm, but the pill is at ex = mx+160 and only visible during storms. Ideally boost shouldn't hide it. 700 vs pill right 550: gap 25 ✓.

OK let me also double check: is there a chance rb is larger making weekly span further left? rb max = max(122, minBox). minBox depends on scale. On a very small landscape (like 640x360), cssScale = 640/1920=0.333 → minBox=ceil(138)=138 → rb=138. Then rstep=154. x: 1900→settings center 1831 (spans 1762..1900); x=1746; dex center 1677 spans 1608..1746; x=1592; upgrades center 1442 spans 1292..1592; x=1276; daily center 1126 spans 976..1276; x=960; weekly center 891 spans 822..960. boost at 700 spans 575..825. weekly left 822 → overlap 822..825! Uh oh, 3px overlap.

Hmm. So rb=138 case is a risk. The harness devices: land844x390 cssScale 0.361 rb=128 → weekly left 852, boost 825 gap 27 fine. Desktop rb=122 → fine. But other small landscape not tested. To be safe, move boost further left.

Given pill right edge is 550, safe zone for boost left is [550, ...]; boost spans [boostX-125, boostX+125]. Need boostX+125 < weekly left (min 822 worst case) → boostX < 697. And boostX-125 > 550 → boostX > 675. So boostX in (675, 697). boostX=685 → spans 560..810. Gap to pill 10, gap to weekly 12 (worst case). Tight.

Hmm. This is getting fragile. Let me reconsider the whole landscape arrangement.

Alternative: Move the boost button to the RIGHT side of the second row, i.e., under the settings/dex buttons on the right, far from money panel. But the top row is fully occupied on the right. Second row on the right at y=176: e.g., boostX = width - 20 - bw/2 = 1900-125 = 1775 spans 1650..1900, y 112..240. Does it overlap any top-row button? Top row bottoms: y=74+64=138 (land844). boost top 112 < 138 → y overlap, and x overlap with settings(1772..1900)/dex(1628..1756)/upgrades(1312..1612). So overlaps. Not good unless boostY lower, but belt=250 limits.

Alternative: Make the second row contain both daily-adjacent items... hmm.

Let me step back and reconsider: What's on the second row? Only boost. And event pill (left). 

Maybe better: put boost in the second row on the LEFT, under the money panel, and move the event pill elsewhere (e.g., centered at bottom of top area or to the right). But changing event pill position affects other tests (ff-landscape.mjs maybe). Risky.

Alternatively: reduce the boost button width in landscape to fit. bw=250 → could be 200. Then boost spans boostX±100. With boostX=700 → 600..800. weekly left worst case 822 → gap 22. pill right 550 → gap 50. Better. But then boost label '2x CASH' + icon at width 200 might be cramped.

Hmm. Let me reconsider: is the worst-case rb=138 realistic? Landscape phones: smallest common is 568x320 (iPhone SE landscape) → cssScale = 568/1920 = 0.2958 → minBox = ceil(46/0.2958)=ceil(155.5)=156 → rb = max(122,156)=156! Even bigger. rstep=172.

Oh that's much bigger. Let me recompute for rb=156:
x=1900. settings center 1900-78=1822 spans 1744..1900. x=1728.
dex center 1728-78=1650 spans 1572..1728. x=1566.
upgrades center 1566-150=1416 spans 1266..1566. x=1566-316=1250.
daily center 1250-150=1100 spans 950..1250. x=1250-316=934.
weekly center 934-78=856 spans 778..934. x=856-172=684.
So weekly spans 778..934. boost must have right edge < 778. boostX+125 < 778 → boostX < 653. And > 550+125=675 for pill. Contradiction again! 675 > 653.

So with the current one-row-of-5-plus-boost design, small landscape breaks. But is small landscape tested? The harness tests land844x390 (forced landscape by dimensions 844x390) and desktop1366x768. It does NOT test 568x320. So strictly, I only need to pass the harness.

But the spec likely wants robustness. Hmm. However, "Do what has been asked; nothing more, nothing less." The task is to finish Sprint 2 and get the harness green. But the harness is a proxy; the real spec is mobile excellence. Let me not over-engineer, but also not make something that obviously breaks on common small landscape.

Let me reconsider: maybe a cleaner landscape layout is to put the boost in the second row, and drop the UPGRADES label button to icon-only as well (making all top-row buttons round), freeing horizontal space. Then the top row = 5 round buttons (settings, dex, upgrades, daily, weekly) + boost in second row.

Actually wait, another idea: put boost in second row at the far left under money, and move event pill to the right side of second row (under the control cluster). Let me check event pill right side: pill 280 wide. If centered at ex = width - 20 - 140 = 1740 → spans 1600..1880, y 141..211 (ey=176). That would overlap nothing on second row (boost at left). And top row bottoms 138 < 141 → no overlap. For rb=156 (small landscape), top row bottom = y + rb/2 = max(68, 78+10)=88? wait y = max(68, bh/2+10) = max(68, 78+10=88) = 88. top row bottom = 88+78 = 166. Then pill top 141 < 166 → overlaps top row. Hmm.

This is getting complicated. Let me simplify: the event pill can stay where it is (left, ex=mx+160). Put boost in second row to the LEFT but at a position that avoids the pill by going even further left, i.e., boost under the money panel's left portion.

If boostX = mx + bw/2 = 375 → spans 250..500. Pill spans 270..550. Overlap. To avoid pill, boostX - 125 > 550 → no. Or boost right < 270 → boostX < 145, off screen.

So boost can't share the left area with the pill.

OK, decision: I'll relocate the event pill in landscape to avoid conflict, OR keep boost to the right of the pill and just make it fit by making all top-row buttons round (freeing space so weekly starts further right).

Let me reconsider: if landscape top row is 5 round buttons + no wide rects, total width used = from x=1900 leftward: 5 buttons at rstep each (rb+16). For rb=156: 5*(156+16)=860 → leftmost (weekly) center at 1900 - (4*172 + 78) = 1900 - 766 = 1134? Let me compute properly.

Start x=1900 (right edge). Button i center = x - rb/2, then x -= rstep.
- settings center 1822, x=1728
- dex center 1650, x=1566
- upgrades center 1476, x=1394
- daily center 1304, x=1222
- weekly center 1130, x=1006
weekly spans 1052..1208. Money panel right = 650. Gap 402. 

And boost second row at, say, boostX = 700 (mx+450): spans 575..825. weekly left 1052 → gap 227 ✓. pill right 550 → gap 25 ✓. 

For land844 rb=128: 
- settings center 1836, x=1756
- dex center 1692, x=1628
- upgrades center 1564, x=1500
- daily center 1436, x=1372
- weekly center 1308, x=1244
weekly spans 1244..1372. boost 575..825 gap 419 ✓.

For desktop rb=122:
- settings 1839 x=1762; dex 1701 x=1624; upgrades 1563 x=1486; daily 1425 x=1348; weekly 1287 x=1226.
weekly 1226..1348. boost 575..825 ✓.

So making landscape UPGRADES icon-only (round) frees tons of space and lets 5 round buttons fit on the right with weekly far from boost. That's clean and consistent with portrait (which already uses icon-only round for upgrades).

But wait — desktop users lose the 'UPGRADES' text label. Is that acceptable? Portrait already does icon-only. Hmm, on desktop there's plenty of room, a label is nicer. But the money panel is at 250..650 and now with 5 round buttons ending at 1226, there's a big gap 650..1226. We could keep the wide UPGRADES rect which fills that gap nicely. 

Hmm, so maybe the real problem is only the ordering: currently the cluster is [settings, dex, UPGRADES(300), daily(300), weekly] and boost below-left. The gap between money(650) and cluster-left is what matters for boost.

Let me reconsider keeping the wide buttons but ensuring boost fits between pill (550) and cluster-left.

Cluster left edge in landscape currently: for land844, weekly left = 852. Boost needs right < 852 → boostX < 727. Pill right 550 → boostX > 675. So boostX=700 works for land844. For desktop, cluster left = weekly left = 870 → boostX<745, so 700 fine. Only small landscapes (rb≥138) break, and those aren't tested.

Given "nothing more than asked", and the harness is the acceptance test for Sprint 2, I could just use boostX = mx+450 (=700). But I'm uneasy about small landscape. 

Hmm, let me check: does the project's spec/harness test small landscape anywhere? ff-landscape.mjs is a recent file. Let me check what devices it tests. If ff-landscape.mjs tests 568x320, then I must handle it.

Let me read ff-landscape.mjs.

The landscape harness tests smaller viewports too. Let me check whether my Hud changes regressed it.

The only real fix needed: make the landscape UPGRADES button round/icon-only (like portrait) so the top-row cluster shrinks and WEEKLY clears the boost button. Let me apply that.

Now replace the if/else upgrades block.

Now update boostY 176→172 and the boostX (already mx+560). Let me read the current boost block.

Now `bh` in landscape is still used by the boost Button h: bh, and dailyH = bh. And rb. Fine. No unused vars now (uw removed).

Wait — is `bh` still used elsewhere? Yes boost h and dailyH. Good.

Now typecheck and run the harnesses.

ff-weekly passes. Now confirm ff-landscape didn't regress.

Both pass, including the previous belt warning cleared. Let me run the build and the other preview harnesses to confirm no regressions.

Both harnesses are green. Let me run the build plus the other regression harnesses.

Build is green. Let me review the Phase 3 report to know the structure, and run the remaining regression harnesses.

Let me run the remaining regression harnesses that touch the HUD.

ff-daily passes. Now run mobile-ui-audit.mjs and ff-phase3-audit.mjs and ff-verify.mjs. Let me look at ff-phase3-audit.mjs briefly to know what it checks (it might be the acceptance for Phase 3). Let me read it.

This is just a capture script (screenshots), not assertions. It's fine. Let me run it to regenerate the audit screenshots (including the new HUD). Actually, it doesn't check weekly. It might be worth adding a weekly capture, but the ff-weekly.mjs already screenshots the weekly tabs. Fine.

Let me run mobile-ui-audit.mjs and ff-verify.mjs to ensure overall integrity. Let me read mobile-ui-audit briefly? It's probably a capture too. Let me just run ff-verify.mjs (the main verification) and mobile-ui-audit.

Let me run ff-verify.mjs.

All good. Now let me run mobile-ui-audit.mjs and ff-collection.mjs and ff-modals.mjs quickly to confirm no regressions. Actually, given the change was only Hud layout, ff-modals and ff-collection are unaffected. mobile-ui-audit may check HUD. Let me run mobile-ui-audit.mjs.

Actually let me be efficient and run ff-collection, ff-modals, mobile-ui-audit in one command sequentially? They each spawn Chrome; running sequentially in one shell command is fine.

Let me check what mobile-ui-audit does first — quick grep for "RESULT" or "fail".

mobile-ui-audit.mjs has no assertions (a capture script). Let me run ff-collection.mjs and ff-modals.mjs to confirm no regression (they have assertions).

ff-collection passed. modals still running. Let me wait and check.

---

**User**

continue

**Assistant**

The modals crash is a puppeteer frame-detach flake (ran back-to-back with another harness). Let me re-run it alone.

All harnesses are green. Sprint 2 is verified. Now let me update the Phase 3 report, then check the spec for Sprint 3 requirements.

Let me read the spec around lines 240-360 (research points, projects, tree) and 780-930 (sprints, requirements). Let me read those ranges.

Phase 4 (Research Lab) is the Sprint 3 target. Let me read the Sprint list section 780-940 to map sprints and requirements precisely, plus Phase 5 weekly specimen and other phases.

Let me read lines 780-940.

Let me read the Sprint 2 game modules to document them accurately and prepare for Sprint 3.

Now orders.ts and specimen.ts.

Now specimen.ts.

Now let me review the state integration points.

Sprint 2 is complete and verified. Let me document it in the report.

Sprint 2 is documented. Now let me plan Sprint 3 (Research Lab + Factory Customization). Let me set up a todo list and study the core modules.

OK. Factory customization: themes (lab background tints) + decorations (shelves, equipment, lighting, animated decorations, trophies, backgrounds). Unlocked through collection milestones, research, weekly contracts, special discoveries. Cosmetic, separate from gameplay power.

That's a big system. Given "prioritize polished execution over feature quantity" and Sprint 3's scope is large, I need to decide how much to implement. The spec says "If scope or technical constraints prevent completing everything, prioritize quality and explain what remains unfinished."

Given the enormous scope (research lab with 3 branches + tree UI + factory customization with themes/decorations), I should implement Research Lab fully (it's "VERY HIGH" priority) and a solid, coherent Factory Customization (themes + a set of decorations applied to the game background/sprites, unlocked via research/collection/contracts).

Let me look at the current background/art to see how a theme could be applied. Let me read GameScene.ts and the art modules.

Let me first read state.ts fully and economy.ts, then GameScene, then modals.ts.

This is a lot of reading. Let me read state.ts now.

Let me read the rest of state.ts (130-555). That's a lot. Let me read in chunks. But maybe I can target: income-related methods (incomePerSec), upgrade purchase, addMoney, pods, fuse. Let me grep for method signatures.

Now economy.ts to understand incomeMultiplier, baseIncome, offlineCapHours, etc. Let me read economy.ts.

Now save.ts. Let me read it.

Good. Now I understand save. Now modals.ts: I need to see the Modal base class and one tabbed modal (DailyModal) and the GameApi interface, plus how tabs are built. And GameScene wiring (openDaily/openWeekly, HudHandlers). And the HUD. Let me read modals.ts around the Modal base and WeeklyModal. modals.ts was truncated in context. Let me read the beginning (Modal base + GameApi) and the WeeklyModal.

Let me read modals.ts lines 1-200 and the WeeklyModal ~1370-end.

Actually the file is large. Let me read specific parts.

Let me grep for "class Modal", "class DailyModal", "class WeeklyModal", "interface GameApi", "class TabbedModal", "class DexModal", "class SettingsModal", "export class".

Now let me read the Modal base class in widgets.ts (to know how to build modals: win, close, tabs). And the Tabs class. Let me read widgets.ts fully.

widgets.ts was truncated in context. Let me read it.

Now I have a clear picture of the UI toolkit. Now let me read the DailyModal (a tabbed modal in portrait/landscape) to mirror the structure for the ResearchModal. Let me read modals.ts 1038-1370.

I'll start Sprint 3. Let me first verify the current project state and re-read the key files I need to modify.

Let me read the core files I'll need to modify for Sprint 3.

Let me locate the spec file and read the key template modules.

Let me read the spec file for PHASE 4 and PHASE 6. It's a long text file. Let me read it but it might be very long. Let me grep for "PHASE 4" and "PHASE 6" to find relevant sections.

Actually let me read it in chunks. First let me find the offsets by grepping.

Now let me read PHASE 13 around line 797-880 to understand the implementation order for Sprint 3.

Now I have a good understanding. Let me read the remaining key files: weekly.ts (as a template for research.ts), the modals.ts tail (DailyModal/WeeklyModal), and the report file.

Let me read weekly.ts and the modals.ts relevant parts. modals.ts is large; let me read the DailyModal/WeeklyModal portions. Let me grep for line numbers of modal classes.

Let me read the DailyModal and WeeklyModal, and the end of modals.ts. Also the report file.

Let me read modals.ts from line 1038 to end (DailyModal + WeeklyModal).

I have a good grasp of the modal structure. Let me read the rest of WeeklyModal (from 1417 to end ~1750) to see the specimen tab and orders tab pattern, and where modals.ts ends.

Now I understand the modal patterns well. Let me look at how GameScene wires up modals (Hud handlers) — need to add a research entry point. Let me look at the GameScene, Hud.ts, and see how `weekly` is opened.

Let me read the GameScene file and Hud.ts.

Now let me look at GameScene.ts to see how Hud handlers + modals are wired up (the `weekly` handler, `weeklyClaim*` methods), and how the API is provided.

Let me grep in GameScene for relevant patterns.

Let me read GameScene.ts around lines 100-300 and 720-930 to fully understand the wiring, and the payout method.

Now let me read the payout method and the weekly claim methods, and the end of GameScene to understand where to add things. Also read lines 740-930.

Now I have a complete picture. Let me look at the report file, and then design Sprint 3.

Let me read the report file (may be long).

Now I have a full picture. Let me plan Sprint 3 implementation.

## Sprint 3 Design

### Part A: Research Lab (PHASE 4)

**Data module `src/game/research.ts`** (Phaser-free):
- 3 branches: MUTATION RESEARCH, FACTORY RESEARCH, CREATURE RESEARCH.
- Each branch has a list of projects (nodes) with:
  - id, branch, name, description (what it unlocks), cost in RP, tier/row (for tree layout), prerequisites (parent project id), effect.
- Effects must be **real** and integrated: 
  - Mutation Research: mutation discovery clues, research bonuses (increase mutation chance?), special mutation visual effects.
  - Factory Research: small permanent production improvements (belt speed, spawn interval?), factory visual upgrades, efficiency.
  - Creature Research: creature info, secret recipe clues, collection rewards, discovery-related bonuses.

Given the constraint "Keep cosmetic progression separate from gameplay power" applies to Factory Customization (PHASE 6), not research. Research CAN improve gameplay (small permanent production improvements).

But I must be careful: effects must integrate into economy.ts helpers. Existing helpers: `beltSpeed`, `spawnInterval`, `binCapacity`, `clawInterval`, `mutationChance`, `offlineRate`, `offlineCapHours`, `shinyChance`. These take `Upgrades`. Adding research effects would require threading research into those, which is complex.

Let me think about a simpler but genuine integration. The cleanest approach that respects the existing architecture: research projects apply **permanent modifiers** that multiply on top of upgrade-derived values, implemented in `state.ts` wrappers, OR research grants immediate rewards (coins, parts, badges) plus unlocked cosmetics.

Hmm. Actually, let me reconsider scope. This is a huge task and I've got limited context. Let me design something achievable but genuine and verifiable.

Given the existing code, `state.incomePerSec()` uses `creatureIncome` which uses `incomeMultiplier(this.u)`. I can add a research multiplier there. Belt speed/spawn are used in Belt.ts reading `beltSpeed(this.u)` presumably. Let me check where these are consumed.

Actually let me keep the research effects central and minimal but real:
- Factory Research projects increase a global `researchIncomeBonus` (permanent income multiplier) and reduce spawn interval (production improvement).
- Mutation Research increases mutation chance / shiny chance.
- Creature Research increases discovery bonus / collection rewards / shows hints.

To integrate cleanly, I'll add a helper on GameState that returns the aggregated research effects, and modify the specific consumers.

Let me check where economy helpers are consumed (Belt.ts, FusionPanel.ts, PodPanel.ts).

Actually, let me think about a much cleaner approach that minimizes risk: **research effects are applied as additive/multiplicative modifiers stored in `d.researchState.done` (list of completed project ids)**, and I expose:
- `state.researchProdMult()` → multiplier for income (Factory Research)
- `state.researchBeltMult()` → belt speed / spawn
- `state.researchMutBonus()` → added mutation chance
- `state.researchShinyBonus()` 
- `state.researchDiscoveryMult()` → discovery bonus multiplier

And modify consumers minimally.

Hmm, this is getting complex and risky. Let me check what the harness will verify and what matters for "genuine". The spec says research should be meaningful and visible. 

Let me take a balanced approach:
- Research projects have **real gameplay effects** that are simple to wire:
  - Production: `+X% income` (Factory), `faster belt/spawn` (Factory)
  - Mutation: `+X% mutation chance` (Mutation), shiny chance
  - Creature: `+X% discovery bonus` (Creature)
- Plus each branch completion unlocks a **factory theme** (ties into PHASE 6: decorations unlocked via research).
- Plus research grants "creature info" (secret recipe clues) — the Creature branch can reveal a hint (cosmetic/informational).

Effects wiring: Let me look at economy.ts to see the exact signatures.

Let me read economy.ts.

Now let me check how these economy helpers are consumed, particularly in Belt.ts (beltSpeed/spawnInterval) and where mutationChance/rollMutation are called (state.fuse → rollMutation(this.u, ...)). 

The cleanest integration for research effects that is genuine and low-risk:

I'll design research projects whose effects are applied via **GameState** wrappers so the rest of the game already goes through GameState:

- `state.creatureIncome(c)` — add `* this.researchIncomeMult()`.
- `state.offlineEarnings` uses `baseIncome(c) * incomeMultiplier(this.u)` directly — I could add research mult there too.
- Belt speed/spawn: Belt.ts calls `beltSpeed(this.state.u)` and `spawnInterval(this.state.u)`. I could change to `this.state.beltSpeed()` / `this.state.spawnInterval()`. Let me check Belt.ts.

Actually, let me minimize. Let me check Belt.ts usage.

Given context constraints, let me decide on a focused, genuine set of research effects:

**Mutation Research branch** (3 projects):
- "Mutagen Tracking" — reveals mutation odds in the FREAKDEX / increases mutation chance +2% (flat added to mutationChance).
- "Compound X" — +1% shiny chance.
- "Unstable Serum" — mutation chance +4% (or special mutation visual effect — a glow on mutants).

**Factory Research branch** (3 projects):
- "Conveyor Tuning" — belt speed +10%.
- "Auto-Loader" — spawn interval -10%.
- "Overclock" — income +15%.

**Creature Research branch** (3 projects):
- "Field Notes" — +25% discovery bonus.
- "Recipe Archive" — reveals secret recipe hints in dex (info; and +10% discovery).
- "Rare Genome" — +5% shiny/+10% discovery.

Hmm, this is a lot of wiring. Let me instead make research effects simpler with clear categories but implement them through a single aggregate function `researchEffects(done)` returning:
```
{ incomeMult, beltMult, spawnMult, mutAdd, shinyAdd, discMult }
```
And apply:
- `creatureIncome`: `* effects.incomeMult`
- `offlineEarnings`: `* effects.incomeMult`
- Belt: apply beltMult/spawnMult
- `fuse` rollMutation: pass an adjusted `u`? rollMutation takes `u`. I could create a shallow clone of u with mutated values, but mutationChance is derived from u.mutation. Simpler: modify `rollMutation` to accept extra params? That changes signature used in tests? Let me grep for rollMutation usage.

Actually — simplest robust approach: add optional params to `rollMutation(u, shinyCount, storm, rng, featured, bonus)` where bonus adds to chance. And add optional to `rollPart`? Not needed.

But changing shared functions risks breaking the existing harnesses. Let me minimize by having GameState compute an "effective upgrades"-like boost differently.

OK given the scale and risk, let me reconsider the whole Sprint 3 scope to something implementable and verifiable within this session:

**Research Lab**: a real progression system where projects are purchased with RP and grant:
1. **Cosmetic/visual unlocks** (factory themes, mutation glow) — easy to implement and verify.
2. **A small set of clean gameplay modifiers** routed through GameState wrappers (income mult, belt/spawn mult, mutation chance flat add, shiny flat add, discovery mult).

I'll implement the gameplay modifiers by adding optional parameters or wrapper methods. Let me check consumers of beltSpeed/spawnInterval/mutationChance/rollMutation.

Let me grep.

Now I understand the integration points. Let me design a clean approach.

The key insight: the game already routes production through GameState wrappers (`creatureIncome`, `incomePerSec`, `offlineEarnings`, `binCap`). Belt uses `beltSpeed(this.state.u)`, `spawnInterval(this.state.u)`, `shinyChance(this.state.u)`, `rollPart(slot, packs, this.state.u, rng)`. Fuse uses `rollMutation(this.u, ...)`.

Approach: Add research modifiers as **extra optional parameters** to `rollMutation` and add GameState methods. But simpler and lower-risk: add the research modifiers **into the `Upgrades` passed** — no, Upgrades is a fixed record.

Best clean approach: Add a small set of new functions in economy.ts that take an optional extra multiplier:
- `incomeMultiplier(u, extra = 1)` → `(1 + 0.2*u.income) * extra`
- `beltSpeed(u, mult = 1)`
- `spawnInterval(u, mult = 1)`
- `mutationChance(u, add = 0)`
- `shinyChance(u, add = 0)`
- `discoveryBonus(c, u, extra = 1)`

Then GameState passes the research-derived extras, and Belt passes `state.researchBeltMult()` etc.

This keeps backward compat (all existing calls without extra args unchanged → existing harnesses unaffected) and threads research effects through.

Then GameState exposes:
- `researchProdMult()` from Factory Research project
- `researchBeltMult()`
- `researchSpawnMult()`
- `researchMutAdd()`
- `researchShinyAdd()`
- `researchDiscMult()`

And modify:
- `creatureIncome`: `baseIncome(c) * incomeMultiplier(this.u, this.researchProdMult()) * ...`
- `offlineEarnings`: `baseIncome(c) * incomeMultiplier(this.u, this.researchProdMult())`
- `fuse`: `rollMutation(this.u, shiny, this.storming, rng, this.featuredMut, this.researchMutAdd())`
- Belt: `beltSpeed(this.state.u, this.state.researchBeltMult()) * this.speedMult`, `spawnInterval(this.state.u, this.state.researchSpawnMult())`, `shinyChance(this.state.u, this.state.researchShinyAdd())`.
- `discoveryBonus` in fuse: multiply by researchDiscMult.

That's genuine and low-risk.

Now, research projects. Let me define branches and projects:

```
export type ResearchBranch = 'mutation' | 'factory' | 'creature';

export interface ResearchProject {
  id: string;
  branch: ResearchBranch;
  name: string;
  desc: string;        // what it unlocks
  flavor: string;      // laboratory description
  cost: number;        // RP
  tier: number;        // row (0,1,2)
  requires: string[];  // prerequisite project ids
  unlock?: string;     // cosmetic/theme/badge id unlocked (optional)
}
```

Branch definitions:
- `mutation` — color purple
- `factory` — color green
- `creature` — color blue

Projects (3 branches × 4 projects = 12, tier rows 0..2 forming a tree):

MUTATION RESEARCH:
- m1 "Mutagen Baseline" tier0 cost 20: +2% mutation chance
- m2 "Compound Tracking" tier1 cost 45, req m1: +3% mutation chance (total +5%)
- m3 "Radiant Serum" tier1 cost 50, req m1: +2% shiny chance
- m4 "Unstable Reaction" tier2 cost 90, req [m2,m3]: unlock "mutation glow" visual effect + unlock theme "neon"

FACTORY RESEARCH:
- f1 "Conveyor Tuning" tier0 cost 20: +12% belt speed
- f2 "Auto-Loader" tier1 cost 45, req f1: -12% spawn interval
- f3 "Process Efficiency" tier1 cost 50, req f1: +12% income
- f4 "Overclock Core" tier2 cost 90, req [f2,f3]: +18% income + unlock theme "toxic"

CREATURE RESEARCH:
- c1 "Field Notes" tier0 cost 20: +25% discovery bonus
- c2 "Recipe Archive" tier1 cost 45, req c1: reveal secret recipe hints (info) +10% discovery
- c3 "Genome Atlas" tier1 cost 50, req c1: +2% shiny
- c4 "Rare Taxon" tier2 cost 90, req [c2,c3]: +30% discovery bonus + unlock theme "golden"

Hmm, wait — the "unlock theme" ties into factory customization. Good — research unlocks cosmetic themes (PHASE 6: "Decorations should be unlocked through: Collection milestones, Research, Weekly contracts, Special discoveries").

Let me simplify effects to what I can compute:

research effects from done set:
```
export interface ResearchEffects {
  prodMult: number;   // income multiplier
  beltMult: number;
  spawnMult: number;
  mutAdd: number;
  shinyAdd: number;
  discMult: number;
}
export function researchEffects(done: string[]): ResearchEffects
```
Compute by summing project effect values. So project def includes an `effect` object with partial fields.

Let me define effects directly on projects:
- m1: { mutAdd: 0.02 }
- m2: { mutAdd: 0.03 }
- m3: { shinyAdd: 0.02 }
- m4: { mutAdd: 0.02, unlock: 'theme_neon' }  (and visual glow flag)
- f1: { beltMult: 1.12 }
- f2: { spawnMult: 0.88 }
- f3: { prodMult: 1.12 }
- f4: { prodMult: 1.18, unlock: 'theme_toxic' }
- c1: { discMult: 1.25 }
- c2: { discMult: 1.10, info: true }
- c3: { shinyAdd: 0.02 }
- c4: { discMult: 1.30, unlock: 'theme_golden' }

Aggregate: prodMult multiplies, beltMult multiplies, spawnMult multiplies, mutAdd sums, shinyAdd sums, discMult multiplies.

### Part B: Factory Customization (PHASE 6)

**Data module**: themes + decorations.

Themes: Default (Neon? Actually default is the existing background), plus:
- Neon Laboratory
- Toxic Laboratory
- Frozen Laboratory
- Golden Laboratory
- Rainbow Laboratory

The existing background is drawn by `makeBackground(scene, w, h)` in `src/art/lab.ts`. Let me read that to see how to tint/theme it.

Decorations: Creature display shelves, laboratory equipment, special lighting, animated decorations, rare creature trophies, background themes. Since we can't easily add new art assets, decorations can be implemented as tinted/extra sprites on the background or as "trophy" markers.

Given constraints, I'll implement:
- **Themes**: a set of color palettes applied to the background via tinting + an accent overlay. Unlock conditions: default free; neon via research m4; toxic via research f4; golden via research c4; frozen via collection milestone (e.g. 50%); rainbow via weekly ultimate badge.
- **Decorations**: cosmetic items placed in the factory that unlock via conditions; e.g. "Specimen Shelf" (collection 25%), "Neon Sign" (weekly ultimate), "Gold Trophy" (a family badge), etc.

To keep it visual and verifiable, I'll render themes by tinting the background image and adding accent overlays. Let me read lab.ts.

Actually — this is getting very large. Let me be realistic about what I can deliver well. The critical thing per the instructions is: "If scope or technical constraints prevent completing everything, prioritize quality and explain what remains unfinished."

Let me deliver a coherent, genuinely integrated Sprint 3:
1. `src/game/research.ts` — branches, projects, effects, save normalize, claim logic.
2. `src/game/customize.ts` — themes + decorations, unlock rules, save normalize.
3. `save.ts` — add `researchState: ResearchSave` (rename existing `research: number` points... careful: `research` is the POINTS number; I'll add `researchLab: ResearchSave` for the project state) and `custom: CustomizeSave`.
4. `state.ts` — getters, claimResearchProject, unlockTheme, setTheme, equipDecoration, effect accessors, wiring into economy.
5. `economy.ts` — optional extra params.
6. Belt.ts — pass research mults.
7. `modals.ts` — `ResearchModal` + `GameApi` methods + `FactoryModal` (customization).
8. `GameScene.ts` — implement API methods, open modals, wire handlers.
9. `Hud.ts` — entry point (a LAB button?). Hmm — the top bar is already full (6 controls). Adding a 7th is a layout risk (we just fought that battle). 

Better: put the Research Lab entry point **inside the FREAKDEX** (DexModal) as a new tab, AND/OR inside the Settings? The spec says "Introduce the system at an appropriate point in progression" and "Do not create an overwhelming interface for new players."

Actually, a cleaner design: **Research Lab and Factory Customization both live as new tabs inside the existing FREAKDEX modal** (which already has tabs COLLECTION/SECRETS/PARTS/STATS). Hmm, but they're substantial. Alternatively add a new LAB button.

Given the HUD is full, I think the best UX is: add the **LAB** entry inside the FREAKDEX as a new tab "LAB" (research) and "FACTORY" (customization). But DexModal tabs are created somewhere; adding tabs requires reading DexModal.

Hmm. Actually — simpler and better for discoverability + avoiding HUD layout churn: Add the Research Lab as an **icon-only round button** in the HUD top row is risky. 

Let me reconsider: The HUD currently has, portrait: row1 = [settings, dex, upgrades, weekly] (x cursor moving left), row2 = [daily (wide), boost]. Landscape: row1 = [settings, dex, upgrades, weekly, daily(wide)] and boost on row2.

Adding a 7th control risks overlap again. I'd rather not.

Alternative: **Research Lab opens from the FREAKDEX** (the dex is "the lab book"). Actually thematically perfect: the FREAKDEX is the research archive. Add a new tab in DexModal: "RESEARCH". And Factory Customization could be a settings option... no.

Hmm, but the spec explicitly wants a visual research tree interface and factory customization. Let me put:
- **RESEARCH tab** inside FREAKDEX (LAB) — with the tree.
- **FACTORY tab** also inside FREAKDEX? That's odd for customization.

Better idea: Since `UpgradesModal` is the "SHOP" (wrench icon), and it already has tabs (UPGRADES / PACKS), I could add a third tab... no.

Let me just check DexModal's structure to see how tabs are built, then decide. Let me read DexModal (lines 557-863).

Actually, let me reconsider the HUD. Since landscape row1 has: settings, dex, upgrades, weekly, daily. The `x` cursor after daily is `x -= dailyW + 16`. Then weekly. So there's room? The money panel is at mx=250, mw=400 → spans 250..650, height 96 at y 10..106. The boost is at mx+560=810, y=172. Hmm.

Adding a 6th/7th round button in landscape row would push left toward the money panel. At 1366 wide (desktop), width=1366? No — logical canvas is 1920 wide in landscape. So width=1920 logical. Plenty of room on desktop. On landscape phone (844×390 → logical 1920×1080), also 1920 logical wide. So actually landscape has tons of logical width; the constraint was the *money panel* and *boost*.

Wait, the earlier overlap was `weekly<->boost` in landscape. Boost is at mx+560 = 810, y=172. Weekly was placed in row1 at y≈68..190 (bh=122 → y=Math.max(68, 61+10=71)=71, so button spans y 71±61 = 10..132). Boost at y=172 spans 172±61=111..233. So weekly (10..132) and boost (111..233) overlap vertically in 111..132! And horizontally weekly at x≈? and boost at 810±125=685..935. So they collided. The fix moved boost to 172 (was 176) and made upgrades round. Hmm, still 172.

Actually the real fix: weekly button x position. Let me not touch the HUD again — it's fragile and verified.

**Decision**: Put both new interfaces inside the **FREAKDEX** modal as new tabs. This:
- Avoids HUD layout risk entirely.
- Is thematically coherent (the FREAKDEX is the lab's archive/terminal).
- The dex badge already exists.

But wait, DexModal may be quite full with tabs. Let me read it.

Hmm, actually, let me reconsider once more. Adding tabs to DexModal also requires care for layout/fit (ff-modals tests all dex tabs). Adding 2 tabs changes tab count from 4 to 6 — the Tabs component handles N tabs.

Alternatively: create a **separate "LAB" modal** opened from a round button that REPLACES... no.

Let me look at DexModal to decide.

Let me read lines 557-870.

Now I have a complete picture. Let me design the implementation carefully and minimize risk.

### Decision on entry points

I'll add the Research Lab and Factory Customization as **new tabs inside the FREAKDEX** modal. This avoids HUD layout churn. The Tabs component supports N tabs. Current tabs: COLLECTION, SECRETS, PARTS, STATS (4). Adding: RESEARCH, FACTORY → 6 tabs.

Wait, but the DexModal is titled "FREAKDEX". Research Lab inside the dex is a bit odd but the "static 940" tab width / N would shrink each tab to 940/6 ≈ 156 which is fine.

Hmm, but actually the spec wants the research tree to feel like a laboratory and be a major system. Burying it in the dex is suboptimal but acceptable and low-risk. However, the FF-weekly harness's `ff-modals.mjs` tests dex tabs — adding tabs there means I need to ensure they fit.

Alternatively — I realize there IS a clean HUD slot: repurpose is risky.

Let me reconsider: The spec says "Introduce the system at an appropriate point in progression. Do not create an overwhelming interface for new players." This suggests a separate entry point that unlocks. 

Given the HUD constraint, I think the best is: **Add a new round "LAB" HUD button** but place it carefully. Actually no — we spent a whole sprint on HUD overlap. 

Hmm, wait. Let me re-read: the HUD top row in landscape currently ends with weekly, and `x` continues to decrease. In portrait, row1 = settings, dex, upgrades, weekly. Row2 = daily, boost. There's horizontal room in row2 of portrait (daily is 344 wide starting at x=20, boost 300 wide at dailyX+dailyW/2+24+150 = 20+172+24+150 = 366..666; canvas width 1080 → room from 666 to 1080 ≈ 414 logical px). So in **portrait** I could add a LAB button in row2. In **landscape**, row2 has boost at 810; canvas 1920 → room 935..1920 ≈ 985 px. Plenty.

So adding a 7th round button in row 2 (beside boost) is feasible in both orientations without touching row 1. But the ff-landscape harness checks "no overlaps among the six HUD panels" — it enumerates specific buttons? Let me check ff-landscape / ff-weekly for what they enumerate, so I don't break them.

Actually, adding a new control could break the harness's overlap check if it hardcodes a list. Let me check ff-landscape.mjs and ff-weekly.mjs quickly.

Given the risk, and to respect "don't over-engineer", let me go with the **FREAKDEX new tabs** approach... 

Hmm, but actually there's an even better option: the **UPGRADES modal** (SHOP, wrench icon) — its UpgradesModal has tabs. Let me check: `new UpgradesModal(this, startTab)`. Let me look at it — it might have ['UPGRADES','PACKS'] tabs. Adding 'RESEARCH' there is thematically "spend points" but factory customization doesn't fit.

Let me just decide: **A new `LabModal` opened from a new HUD round button placed on the second HUD row** (portrait: right of boost; landscape: right of boost). Both rows have ample space. I'll verify with ff-landscape + ff-weekly (which I can update if they hardcode lists).

Actually, hold on. Let me check the harnesses first because they're my verification and I must not break them, and I need to extend them anyway.

Let me read ff-weekly.mjs and ff-landscape.mjs.

Given context budget, let me read them.

Hmm, this is getting extremely long. Let me be decisive and efficient.

**PLAN (final):**

Entry point: Add a **"LAB" round HUD button** (`icon:flask`? no that's weekly; use `icon:book`? that's dex; use a new icon). Let me check available icons. There's `icon:gear`, `icon:book`, `icon:wrench`, `icon:gift`, `icon:tv`, `icon:trophy`, `icon:flask`, `icon:mutation`, `icon:storm`, `icon:belt`, `icon:sell`, `icon:share`, `icon:coin`. I need a distinct icon for the lab. Maybe `icon:mutation` (a DNA/mutation symbol) fits the Research Lab well.

Placement: portrait row2 after boost; landscape row2 after boost. That keeps row1 untouched (the verified layout).

Wait — but in portrait, row2 = daily (20..364) + boost (366..666). Adding lab at 666+24=690 → 690+132=822..954 for a round button (rb up to 148 → 690..838). Canvas 1080. Fine. Actually boost in portrait is `bw=300` wide centered at boostX = dailyX + dailyW/2 + 24 + bw/2 = 20+172+24+150 = 366. So boost spans 216..516. Then lab center at 516+24+rb/2. For rb=132 → 540+66=606 → spans 540..672. Fine.

Hmm wait dailyX = mx + dailyW/2 = 20+172=192, boostX = dailyX + dailyW/2 + 24 + bw/2 = 192+172+24+150 = 538. Boost spans 388..688. Lab center = 688+24+66 = 778 → spans 712..844. Canvas 1080. 

Landscape: boost at mx+560 = 810, y=172, bw=250 → spans 685..935, y 111..233. Lab center at 935+24+rb/2. rb = max(122, minBox). At 1366 desktop... wait logical is 1920 wide. minBox = cssTarget(46). At desktop 1366 CSS / 1920 logical → scale 0.711 → minBox = 46/0.711 = 64.7 → rb = max(122,65)=122. Lab center = 935+24+61 = 1020 → spans 959..1081. Canvas 1920. Fine, no overlap.

But wait, the boost is only present if adsAvailable. In the harness without ads, boost may not exist. So lab placement should not depend on boostY. Let me place lab relative to daily/boost independent: 

Simplest: portrait lab at `(dailyX + dailyW + 24 + rb/2, dailyY)` — no wait that's where boost is.

Let me define clearly:
- portrait row2: daily (starts mx), then controls after it. Currently: boost at dailyX + dailyW/2 + 24 + bw/2.
- I'll place lab after daily: labX = dailyX + dailyW/2 + 24 + rb/2; if boost exists, shift lab by (bw + 24).

Actually cleaner: introduce a `row2x` cursor like the row1 `x` cursor.

Let me restructure:
```
// second row (portrait) / below money (landscape) controls
let row2x = portrait ? mx : mx + 560; // start of second-row cluster
const row2y = portrait ? y + bh + 12 : 172;

// daily
... place at dailyX computed from row2x
```

Hmm, but daily placement differs (portrait = second row left; landscape = row1 middle). The current code is delicate. Let me minimize: keep everything as-is, and add the LAB button at an explicit position that doesn't collide:

portrait: `labX = dailyX + dailyW/2 + (adsAvailable ? bw + 24 : 24) + rb/2`, `labY = dailyY`.
landscape: `labX = mx + 560 + (adsAvailable ? bw + 24 : 0) + rb/2`, `labY = 172`.

That guarantees it's always to the right of both daily(with boost) in portrait and boost in landscape. Good, no overlap.

Hmm, but in landscape, mx+560+bw+24 = 250+560+250+24 = 1084 → +61 = 1145 center, spans 1084..1206. Fine.

OK. But wait: does adding a 7th control risk colliding with the event pill? Event pill portrait at (width-230, 196) = (850,196) with 280 wide panel → spans 710..990, y 161..231. Hmm! Portrait lab at spans 712..844, y = dailyY = y+bh+12. y = rb/2+10 = 66+10=76 (rb=132). dailyY = 76+132+12 = 220. Lab spans y 220±66 = 154..286. Event pill spans 710..990 x, 161..231 y. Lab x spans 712..844 → OVERLAP with event pill!

Hmm. The event pill only shows during storm/rush. The ff-weekly harness checks overlaps among HUD panels — does it include the event pill? Probably not (it's invisible normally). But gameplay-wise it'd overlap.

Let me move the lab button elsewhere in portrait. Alternative: portrait put lab in row1? Row1 currently: settings, dex, upgrades, weekly (x decreasing from width-20). x start = width-20 = 1060, rstep = 132+14=146. settings center 1060-66=994; dex 848; upgrades 702; weekly 556. After weekly x = 556-66-146 = 344? Let me compute: x after weekly placement = x - rstep. Start x=1060. settings at x-rb/2=994, x→914. dex at 848, x→768. upgrades at 702, x→622. weekly at 556, x→476. So row1 occupies x from 476-66=410 to 1060. Canvas 1080. So left region 0..410 is free in row1 but money panel is at portrait? Money panel: mx=20, mw=400, spans 20..420, y 10..114. So row1 left is occupied by money panel. 

So portrait is quite full. Options: put lab below row2 (third row), y = dailyY + bh + 12. That's y≈220+132+12=364 → but belt is at y=330! Controls must stay above belt (harness checks). So no third row in portrait.

Hmm. So portrait has no room for a 7th button without overlapping either money panel, event pill, or belt.

Therefore: **Do NOT add a HUD button.** Put the Research Lab + Factory inside the FREAKDEX as new tabs. That's the safe, verified-friendly choice.

Actually wait — reconsider: is there another natural entry? The **UPGRADES/SHOP modal**. Let me check UpgradesModal tabs.

Let me read UpgradesModal (lines 396-549).

Actually, I'll go with the FREAKDEX approach. It's thematically sound: the FREAKDEX is the research terminal. Add tabs "RESEARCH" and "FACTORY".

Hmm, but 6 tabs at 940 width = 156 each; labels "COLLECTION"(10 chars), "SECRETS", "PARTS", "STATS", "RESEARCH", "FACTORY". At font size ~ let me check Tabs implementation... it likely auto-sizes. Risky but let's see.

Alternatively put Research as tab 5 in FREAKDEX and Factory as a separate Settings option? Factory customization is visual — could be a Settings tab too.

Hmm. Let me look at Tabs and UpgradesModal quickly to make the best call.

Let me read widgets Tabs + UpgradesModal.

Given budget, let me read the Tabs class and UpgradesModal.

Interesting! `UpgradesModal` already has tabs `['FACTORY', 'RESEARCH']` — where "FACTORY" = upgrades and "RESEARCH" = packs. So the naming is already occupied. Hmm, that's the existing shop. Not ideal to reuse.

OK. Decision: I'll put the **Research Lab** and **Factory Customization** into the **FREAKDEX** modal as two new tabs. Tabs: `['COLLECTION','SECRETS','PARTS','STATS','RESEARCH','FACTORY']`.

Hmm, 6 tabs. But "FACTORY" convention clash again. Let me rename: `['COLLECTION','SECRETS','PARTS','STATS','LAB','STYLE']`? The spec name is "Research Lab" and "Factory Customization". Let me use `'RESEARCH'` and `'FACTORY'`. Fine.

Actually, let me step back: maybe it's cleaner to create a **dedicated `LabModal`** and open it from a button inside... the FREAKDEX? Meh.

I'll go with: DexModal gets 2 new tabs RESEARCH and FACTORY. Simple, one entry point (existing dex button), no HUD changes.

Wait, but there's a concern: the fft-modals harness enumerates dex tabs by clicking through them. Adding 2 tabs means the harness may only test the first 4. That's fine.

Also the `Tabs` component at 940 width with 6 tabs → need to check it renders labels without overlap. Let me read Tabs class.

Let me read widgets.ts Tabs (302-end).

Tabs: `bw = Math.min(300, (w - (n-1)*14)/n)`. With w=940 and n=6: (940 - 70)/6 = 145. So each tab 145 wide, 6 tabs → total 6*145 + 5*14 = 870+70 = 940. Fits exactly. Labels like "COLLECTION" at size 26 in a 145-wide button — might overflow slightly but Button text isn't clipped; it may overlap neighbors. "COLLECTION" is 10 chars at size 26 ≈ 10*15 = 150px > 145. Slight overlap risk.

Better: use shorter labels. `['DEX','SECRETS','PARTS','STATS','RESEARCH','STYLE']`? Hmm "COLLECTION" is existing; changing it might break ff-collection harness which checks tabs = COLLECTION/SECRETS/PARTS/STATS.

Hmm! `ff-collection.mjs` asserts "tabs = COLLECTION/SECRETS/PARTS/STATS". If I add tabs, that assertion may fail (if it checks exact equality). Let me check.

This is getting complicated. Let me check ff-collection.mjs's tab assertion.

Given the mounting complexity and risk to existing verified harnesses, let me reconsider: maybe the cleanest, lowest-risk entry point is a **new dedicated modal** opened by a **new HUD control**, but placed in a spot that doesn't conflict — and update the harnesses accordingly (I own them).

But the harnesses are my *verification*. If I change them, I must be careful not to weaken them.

Hmm, let me reconsider the portrait HUD space problem. The event pill is at portrait (width-230, 196) and only visible during events. During events the lab button would visually overlap. But actually, maybe I can place the lab button in the money panel's row... no.

Alternative: In portrait, the money panel spans 20..420 at y 10..114. Row1 controls span x 410..1060 at y ~10..142. So the region below the money panel (y 114..190, x 20..420) is free? The event pill is at 710..990, 161..231. Left region y 120..300, x 20..380 is free-ish... but the belt is at 330. Actually the fusion panel in portrait is at [0,450] and pods at 1170. The area y 150..330 on the left is above the belt - belt spans full width at y=330. So a control at y ~180, x ~100 would be above belt (needs bottom < 330).

Hmm, but that's where... in portrait nothing is there except maybe event pill on the right. So portrait could host a lab button at (mx + something, 200).

This is getting too fiddly and risky.

**Let me make a cleaner decision**: Put Research Lab + Factory Customization as **new tabs in the FREAKDEX** but shorten the tab list smartly. Since the FF-collection harness checks the 4 tabs, I'll update it to expect 6 tabs. That's legitimate — the tabs genuinely changed.

Actually, you know what? Let me reconsider the whole thing from a "what delivers the most genuine value with least risk" angle.

The FF-weekly harness + FF-collection harness + FF-modals harness all exist and are my safety net. Modifying them to accommodate new tabs is fine as long as I keep their rigorous checks.

Let me go with **DexModal new tabs**. Labels: keep 'COLLECTION','SECRETS','PARTS','STATS' and add 'RESEARCH','FACTORY'. For the 6-tab width issue: bw=145. I could reduce font for >=6 tabs. The Tabs component already reduces size when labels.length>=5 (portrait 26 else 30). For landscape 30 in 145 width: "COLLECTION" at size 30 ≈ 175px → overflow. Need smaller. I'll extend the Tabs sizing rule: if labels.length >= 6 → size 22 (portrait 20). And maybe use wrap? No.

Hmm, "COLLECTION" 10 chars * ~11px at size 22 = 110 < 145. OK.

Alright. But also the DexModal's content area: I must ensure the research/factory tabs fit within the modal height (portrait 1640, landscape 900).

Research tree: 3 branches × 3 tiers. In portrait I can stack branches vertically (3 branch sections), each with 4 project rows → 12 projects. With modal height 1640 and content starting ~y 160, each project row ~110 tall → 12*110 = 1320 + headers. Tight but feasible with scrolling? Modal content doesn't scroll (no scroll implemented). Hmm.

Alternatively, research tree: show branches as 3 columns; each column lists its projects compactly. Portrait 1000 wide → 3 columns of ~310 each. Each project card ~ 300w. 3 tiers → 3 rows. 12 cards total, each ~140 tall → 3 rows * 140 = 420. Plus branch headers. Fits easily. 

Landscape 1480 wide, 900 tall: 3 columns of ~470. Each project card 460 wide, 4 rows? If 4 projects per branch stacked vertically: 4*130 = 520 + headers → fits in ~700 content height. 

Hmm, but "research tree" should show prerequisites/lines. I'll draw simple connector lines between tiers within a column.

Let me simplify the tree: each branch = a column. Within a column, projects ordered by tier top→bottom. Draw a vertical spine line + short stubs. Locked (prereq not met) shown greyed with lock; available (affordable) highlighted; completed with check.

OK, this is a solid plan.

Factory tab: list of 5 themes as cards with unlock status + APPLY button; plus decorations list. Themes change the background tint. Decorations... 

Let me simplify Factory Customization to **themes only** + a couple of "decorations" that are visual accents. Actually the spec lists many decoration types; I'll implement **themes** (visual) and **decorations** as unlockable cosmetic items that render as small sprites in the factory (e.g., a glowing sign, a trophy shelf).

Given scope, I'll implement:
- 5 themes (Default is the existing look; the 5 named labs). Each theme = { id, name, css color, tint, unlock condition }. Applying a theme sets `d.custom.theme`, and GameScene tints the background + adjusts accent glow.

Hmm, tinting the whole background image with a single tint will wash out. Better: draw an additive colored overlay rectangle over the background + tint the background slightly. Simpler and effective: overlay a colored translucent rect at depth 1 (above bg depth 0, below fx depth 800).

Actually the background is drawn via canvas with green/purple/teal spots. To make themes distinct, I'll: (a) set the bg image tint toward the theme color slightly, and (b) add a full-screen gradient-ish overlay using two rects. Simplest verifiable: add a themed overlay rect with alpha ~0.22 + a top glow.

Let me implement `applyTheme(scene, bgImage, theme)`.

Decorations: unlock via conditions, and when equipped they render as small emoji-ish sprites? We don't have art. I'll render decorations as simple tinted shapes (like the customerFace approach) — e.g., "Neon Sign" = a glowing rounded rect with text, "Trophy Shelf" = a shelf line with small circles, "Specimen Tank" = a circle with glow. Place them at fixed spots in the factory.

Hmm, this adds a lot. Let me constrain decorations to 4 items rendered as simple vector shapes at fixed positions, plus the theme.

Honestly, given the enormous scope, let me focus 80% on the Research Lab (the highest priority per spec "VERY HIGH") and deliver Factory Customization as themes (+ a few decorations) at a solid but simpler level.

Let me now also consider: **time/context budget**. I've used a lot reading. Let me start writing code now.

Let me define the plan concretely and write files.

### Files to create
1. `src/game/research.ts` — branches, projects, effects, save normalize, claim helpers.
2. `src/game/customize.ts` — themes + decorations, save normalize, unlock rules.

### Files to modify
3. `src/game/save.ts` — add `researchLab: ResearchSave` and `custom: CustomizeSave`.
4. `src/game/economy.ts` — optional extra params on `incomeMultiplier`, `beltSpeed`, `spawnInterval`, `mutationChance`, `shinyChance`, `discoveryBonus`.
5. `src/game/state.ts` — accessors, claimResearch, theme/decoration methods, wiring.
6. `src/scenes/Belt.ts` — pass research mults.
7. `src/scenes/modals.ts` — `ResearchModal`/`FactoryModal` as DexModal tabs + GameApi methods.
8. `src/scenes/GameScene.ts` — implement API, apply theme/decoration rendering.
9. `src/scenes/Hud.ts` — dex badge? already exists. Maybe add "research ready" to dex badge.

### Verification
10. `preview/ff-research.mjs`
11. Update `audit/REPORT-PHASE3.md`.

Let me also decide how research points are shown. Research points are `d.research`. The DexModal RESEACH tab shows `RESEARCH POINTS: N`.

Let me now write `research.ts`.

Let me define carefully:

```ts
export type ResearchBranch = 'mutation' | 'factory' | 'creature';

export interface ResearchEffect {
  prodMult?: number;   // multiplies income
  beltMult?: number;   // multiplies belt speed
  spawnMult?: number;  // multiplies spawn interval (<1 = faster)
  mutAdd?: number;     // additive mutation chance
  shinyAdd?: number;   // additive shiny chance
  discMult?: number;   // multiplies discovery bonus
  unlockTheme?: string; // unlock a factory theme
  clue?: boolean;       // reveals secret recipe hints
}

export interface ResearchProject {
  id: string;
  branch: ResearchBranch;
  tier: number;
  name: string;
  desc: string;
  cost: number;
  requires: string[];
  effect: ResearchEffect;
}
```

Branches meta:
```ts
export const RESEARCH_BRANCHES: {id, name, css, color, blurb}[]
```

Projects (12):

mutation (purple 0xc070ff):
- m1 'Mutagen Baseline' t0 cost 20 req [] effect {mutAdd:0.02} desc 'Mutation chance +2%'
- m2 'Compound Tracking' t1 cost 45 req ['m1'] {mutAdd:0.03} '+3% mutation chance'
- m3 'Radiant Serum' t1 cost 50 req ['m1'] {shinyAdd:0.02} '+2% shiny parts'
- m4 'Unstable Reaction' t2 cost 100 req ['m2','m3'] {mutAdd:0.02, unlockTheme:'neon'} '+2% mutation chance, unlocks NEON LAB theme'

factory (green C.green):
- f1 'Conveyor Tuning' t0 cost 20 [] {beltMult:1.12} 'Belt speed +12%'
- f2 'Auto-Loader' t1 cost 45 ['f1'] {spawnMult:0.88} 'Parts arrive 12% faster'
- f3 'Process Efficiency' t1 cost 50 ['f1'] {prodMult:1.12} 'Income +12%'
- f4 'Overclock Core' t2 cost 100 ['f2','f3'] {prodMult:1.18, unlockTheme:'toxic'} 'Income +18%, unlocks TOXIC LAB theme'

creature (blue C.blue):
- c1 'Field Notes' t0 cost 20 [] {discMult:1.25} 'Discovery bonus +25%'
- c2 'Recipe Archive' t1 cost 45 ['c1'] {discMult:1.10, clue:true} '+10% discovery, reveals secret recipe hints'
- c3 'Genome Atlas' t1 cost 50 ['c1'] {shinyAdd:0.02} '+2% shiny parts'
- c4 'Rare Taxon' t2 cost 100 ['c2','c3'] {discMult:1.3, unlockTheme:'golden'} '+30% discovery, unlocks GOLDEN LAB theme'

Total RP to complete all: 20+45+50+100 +20+45+50+100 +20+45+50+100 = 645.

Research points income: weekly contracts (8..45), orders (10..30), specimen (40), ultimate (150). A player doing everything weekly gets maybe 8+16+28+45=97 + ultimate 150 + orders ~60 + specimen 40 ≈ 350/week. So ~2 weeks to finish. That's "multi-session". Good.

Hmm, maybe too fast. But fine — spec wants meaningful multi-session, ~2 weeks is reasonable. Could bump costs. Let me use costs: t0=30, t1=60/70, t2=140. Total = 30*3 + (60+70)*3 + 140*3 = 90 + 390 + 420 = 900. ~3 weeks. Good.

Let me set: t0=30, t1a=60, t1b=70, t2=140.

Now effects aggregation:
```ts
export interface ResearchEffects { prodMult:number; beltMult:number; spawnMult:number; mutAdd:number; shinyAdd:number; discMult:number; clue:boolean; themes:string[] }
export function researchEffects(done: string[]): ResearchEffects {
  const e = {prodMult:1,beltMult:1,spawnMult:1,mutAdd:0,shinyAdd:0,discMult:1,clue:false,themes:[]};
  for (const id of done) { const p = PROJECT_BY_ID[id]; if(!p) continue; const f=p.effect;
    if (f.prodMult) e.prodMult *= f.prodMult; ... }
  return e;
}
```

Save:
```ts
export interface ResearchSave { done: string[]; }
export function defaultResearch(): ResearchSave { return { done: [] }; }
export function normalizeResearch(raw): ResearchSave
```
Name clash: state already has `research` (points). I'll name the save field `lab: ResearchSave`. Cleaner: `researchLab`.

Let me name it `lab`.

### customize.ts

```ts
export interface ThemeDef { id, name, css, color, tint, overlay, unlock: UnlockRule, blurb }
export type UnlockKind = 'default' | 'research' | 'collection' | 'badge' | 'week';
export interface UnlockRule { kind: UnlockKind; value?: string|number; label: string }
```

Themes:
- 'classic' DEFAULT — always unlocked
- 'neon' — research project 'm4'
- 'toxic' — research project 'f4'
- 'frozen' — collection pct >= 50% (label 'Collect 50% of all freaks')
- 'golden' — research 'c4'
- 'rainbow' — weekly ultimate badge (label 'Complete THE ULTIMATE EXPERIMENT')

That's 6 themes (5 named + default). 

Decorations (cosmetic, unlocked):
- 'shelf' Creature Display Shelf — collection 25%
- 'beacon' Lab Beacon (special lighting) — research m1 completed
- 'trophy' Rare Creature Trophy — any family badge? or collection 100%? Let's use 'collect 75%'
- 'vats' Specimen Vats — serve 5 orders (orders.served >= 5)

Each decoration renders simple vector shapes.

Customize save:
```ts
export interface CustomizeSave { theme: string; decor: string[]; owned: string[] } 
```
Hmm `owned` for decorations that are unlocked & placed. Let me keep: `theme: string` (equipped), `decor: string[]` (equipped decorations), and unlock state computed from progression (not stored) — but "owned" should persist? Unlock is derived from conditions which are monotonic (collection pct, research done, badges), so no need to store owned. Equipping is stored.

Simplify: `CustomizeSave { theme: string; decor: string[] }`. Equipped theme + equipped decorations (subset of unlocked).

Actually to keep it simple and meaningful: themes are equip-one; decorations are toggle on/off (equipped set). 

Let me define unlock check functions in customize.ts taking a context:
```ts
export interface CustomCtx { research: string[]; collectionPct: number; hasUltimateBadge: boolean; served: number; }
export function themeUnlocked(t: ThemeDef, c: CustomCtx): boolean
export function decorUnlocked(d: DecorDef, c: CustomCtx): boolean
```

And `state.customCtx()` builds it.

Now the rendering. In GameScene.create, after adding bg:
```ts
this.themeLayer = this.add.rectangle(0,0,width,height,0x000000,0).setOrigin(0).setDepth(1);
this.decorLayer = this.add.container(0,0).setDepth(2);
```
And `applyCustomization()` sets tint/alpha/color of themeLayer based on equipped theme, and rebuilds decorLayer.

Also need to re-apply on theme change (from modal). Modal calls `api.applyCustomization()`.

Background tint: `this.bg.setTint(theme.tint)` — need the bg image reference. Let me store it.

OK. Let me also handle: `makeBackground` caches by key `bg:WxH`, so tinting the image doesn't affect the texture. Good.

Now, will tinting the whole background darken it? setTint multiplies. A light tint like 0xffffff = no change. For neon theme tint 0xc9a0ff would tint purple. Combined with overlay rect of theme color at low alpha. Let me use tint moderately (e.g., blend toward white) plus overlay.

Simplest robust: keep bg untinted, and add an additive/overlay rect:
- neon: overlay 0x6a2fff alpha 0.18, glow top 0xff59d0
- toxic: 0x39ff14 alpha 0.15
- frozen: 0x59c8ff alpha 0.20
- golden: 0xffc928 alpha 0.18
- rainbow: animated hue-ish (use 3 rects? or a sin-based color swap) — animate tint via tween between colors.

I'll implement an overlay rect (BlendModes.ADD) + set its fillColor from the theme, plus a "tint" applied to the bg image (subtle, e.g. 0xEEDDFF for neon).

Good enough, and verifiable (harness can check `scene.themeLayer.fillColor`).

Let me now check the `txt` helper & C theme colors to use.

I have C from '../ui/theme'. C.green etc. Let me check theme.ts for C fields and txt signature (already saw usage: txt(scene,x,y,str,{size,color,wrap,align,font,strokeW})).

Let me read theme.ts quickly.

Good. Now let me check the harness pattern (ff-weekly.mjs) to write ff-research.mjs.

Let me read ff-weekly.mjs.

Now I have a full picture. Let me create the Sprint 3 modules.

Now `customize.ts`.

Themes: default + neon/toxic/frozen/golden/rainbow.
Decorations: a few.

Rendering info: theme has `tint` (applied to bg image), `overlay` color + alpha, `accent` color for glow.

Let me write.

UnlockRule kinds: 'default' | 'research' | 'collection' | 'ultimate' | 'served'.

Let me define:
```ts
export interface UnlockRule { kind: 'default'|'research'|'collection'|'ultimate'|'served'; value?: string|number; label: string }
```

ThemeDef:
```ts
export interface ThemeDef { id: string; name: string; css: string; color: number; tint: number; overlay: number; overlayAlpha: number; unlock: UnlockRule; blurb: string }
```

Themes:
- classic: default free. tint 0xffffff, overlay 0x000000 alpha 0 (no overlay)
- neon: research m4. tint 0xd7b8ff, overlay 0x6a2fff alpha 0.20
- toxic: research f4. tint 0xc8ffb0, overlay 0x39ff14 alpha 0.16
- frozen: collection 50%. tint 0xbfe6ff, overlay 0x2fa8ff alpha 0.20
- golden: research c4. tint 0xffe9a8, overlay 0xffc928 alpha 0.18
- rainbow: ultimate badge. tint 0xffffff, overlay changes (animated) alpha 0.18

For rainbow I'll animate the overlay color in GameScene via a tween on a data value. Simpler: define `overlay` for rainbow as 0xff5fa2 and add `rainbow: true` flag; GameScene tweens.

Decorations:
```ts
export interface DecorDef { id: string; name: string; desc: string; unlock: UnlockRule }
```
- 'shelf' Creature Display Shelf — collection 25%
- 'beacon' Lab Beacon — research m1 (or f1). Let's use research 'm1' label 'Research Mutagen Baseline'
- 'vats' Specimen Vats — served 5
- 'trophy' Champion Trophy — ultimate badge

Rendering: GameScene draws each equipped decoration at a fixed anchor (portrait/landscape aware). Keep them in areas that don't collide with the belt/fusion/pods. Hmm, the background is busy. Let me place decorations along the top area (below the pipes, above the belt) and near the floor.

Actually decorations could collide with HUD/belt. Let me place them at the bottom corners (on the floor) and along the left/right edges. E.g.:
- shelf: top-left area
- beacon: top-center
- vats: bottom-left floor
- trophy: bottom-right floor

In portrait, pods are at y 1170 centered; bottom area near y 1700? canvas 1920. Floor at 1894. Could place decorations at y ~1780. Fusion panel portrait at [0,450] scale 1 — the fusion chamber is 300x560 at x=0.. hmm, fusionPos[0]=0 means container x=0; chamber art anchored... it may span a lot.

This is getting risky visually. Let me instead render decorations as small, semi-transparent "backdrop" props placed at the far edges (x near 60 and width-60) at mid heights, behind the panels (depth between bg and fx, e.g. depth 5). Since they're behind (depth 5) and the belt is depth ~20-30, fusion 50, pods 50, they'll sit in the background. They're decorative background items. That's safe — they can't "overlap" functionally.

Good: depth 5 decorations + depth 1 theme overlay + depth 0 bg. HUD depth 700, fx 800/3000.

Let me write customize.ts.

Now update `economy.ts` to accept optional modifiers.

- `incomeMultiplier = (u, extra = 1) => (1 + 0.2*u.income) * extra`
- `discoveryBonus = (c, u, extra = 1) => Math.ceil(baseIncome(c) * incomeMultiplier(u) * 15 * extra)`
- `beltSpeed = (u, mult = 1) => 150 * (1 + 0.11*u.belt) * mult`
- `spawnInterval = (u, mult = 1) => Math.max(0.5, 2.3 * Math.pow(0.915, u.spawn) * mult)`
- `mutationChance = (u, add = 0) => 0.04 + 0.012*u.mutation + add`
- `shinyChance = (u, add = 0) => 0.025 + 0.002*u.luck + add`
- `rollMutation(..., add = 0)`: chance = mutationChance(u) + add + 0.2*shiny

Let me edit economy.ts.

Now update `save.ts` to add `lab: ResearchSave` and `custom: CustomizeSave`.

Also add `selfCheck` calls? economy.selfCheck is called somewhere. Let me not worry.

Update save.ts.

Now wire the new systems into `GameState`.

I'll continue the Sprint 3 wiring. Let me look at the current state of the files I've modified.

Let me verify the new modules' exact APIs.

Now let me read customize.ts to confirm the API.

Now let me check the economy.ts changes to confirm the modifier parameters.

Now let's wire the research effects into state.ts. Let me be careful with the `discoveryBonus` signature: `discoveryBonus(c, u, extra)` — note it uses `incomeMultiplier(u)` without extra for the income part, but then applies `extra` separately. Actually looking at it: `Math.ceil(baseIncome(c) * incomeMultiplier(u) * 15 * extra)`. Hmm, the discMult is meant to be `extra` here. That's fine.

Now let me plan the state.ts additions:

1. A cached `re()` for research effects? Since `d.lab.done` changes rarely, I can compute on demand. Simplicity: add a private getter `rx()` returning `researchEffects(this.d.lab.done)`.

2. Thread effects:
   - `creatureIncome(c)`: `baseIncome(c) * incomeMultiplier(this.u, this.rx().prodMult) * ...`
   - `offlineEarnings`: same.
   - `sell(c)`: `sellValue(c, this.u, ...)`. Hmm, should research prodMult apply to sell value? The design: research prodMult multiplies per-second income. sellValue uses incomeMultiplier(u, extra). Should we pass prodMult to sellValue too? Probably yes for consistency—income multiplier applies to sell value economically. But to keep it simple and coherent, I'll pass `prodMult` as extra to sellValue as well. Actually wait — `sellValue` formula uses `incomeMultiplier(u, extra) * 40`. The `extra` compounding makes sell also scale. That seems reasonable and consistent.
   - `discoveryBonus`: `discoveryBonus(c, this.u, this.rx().discMult)`.
   - `fuse`: `rollMutation(this.u, shiny, this.storming, rng, this.featuredMut, this.rx().mutAdd)`.
   - `binCap`: hmm, binCapacity(u) doesn't have a research effect param. Research doesn't affect binCap, so leave it.
   - `beltSpeed` callers in Belt.ts: pass `this.rx().beltMult`. But Belt has `this.state`. I'll add a `state.beltMult()` getter and `state.spawnMult()` and `state.shinyBonus()` / `state.mutAdd()`.
   - `spawnInterval` in Belt.update: pass spawnMult.
   - `shinyChance(this.state.u)` in Belt.spawn: pass `this.state.rx().shinyAdd`. Add getter `shinyBonus()`.

Let me design accessors on state:

```ts
// ---------- research lab ----------
private effects: ResearchEffects | null = null;
private rx(): ResearchEffects {
  if (!this.effects) this.effects = researchEffects(this.d.lab.done);
  return this.effects;
}
```

But cache invalidation after buying research. Since buyResearch mutates d.lab.done, set `this.effects = null`. Also on reset(). Simplest: don't cache, compute each time. researchEffects is cheap (12 items). But it's called in creatureIncome per pod per frame → incomePerSec called each tick. 12 iterations × podCount each frame is trivial. I'll cache and invalidate to be safe, but simplicity favors no cache. Let me just not cache: `private rx() { return researchEffects(this.d.lab.done); }`. Actually that allocates an object each call each frame — minor GC. Cache is better. I'll cache with invalidation in buyResearch and reset.

Hmm, but `this.effects` naming collides? No. Let me name `private rxCache`.

Getters:
```ts
researchEffect(): ResearchEffects { return this.rx(); }
beltMult() { return this.rx().beltMult; }
spawnMult() { return this.rx().spawnMult; }
shinyBonus() { return this.rx().shinyAdd; }
mutAdd() { return this.rx().mutAdd; }
```

Actually I want minimal API. Let me expose:
- `researchEffects(): ResearchEffects` (public, used by Belt/GameScene)
- `hasClue(): boolean` → `this.rx().clue`

Belt can call `this.state.researchEffects().beltMult` etc. But calling per-frame getter that allocates... with cache it's fine.

Research claim methods:
```ts
researchProjects(): ResearchProject[] { return RESEARCH_PROJECTS; }
projectById(id) { return PROJECT_BY_ID[id]; }
researchDone(id) { return researchDone(this.d.lab.done, id); }
researchAvailable(id) { return researchAvailable(this.d.lab.done, id); }
researchLocked(id) { return isLocked(this.d.lab.done, id); }
```
Need `isLocked` import too. Currently imported: PROJECT_BY_ID, RESEARCH_PROJECTS, ResearchEffects, ResearchProject, isAvailable as researchAvailable, isDone as researchDone, researchEffects. Add `isLocked as researchLockedFn`, `branchProgress`, `RESEARCH_BRANCHES`, `RESEARCH_TOTAL_COST`, `ResearchBranch`.

Hmm, but I should avoid unused imports (`noUnusedLocals`). Only import what I use.

```ts
buyResearch(id: string): boolean {
  const p = PROJECT_BY_ID[id];
  if (!p) return false;
  if (!researchAvailable(this.d.lab.done, id)) return false;
  if (this.d.research + 1e-9 < p.cost) return false;
  this.d.research -= p.cost;
  this.d.lab.done.push(id);
  this.rxCache = null;
  this.dirty = true;
  this.emit('research');
  this.emit('lab', id);
  return true;
}
```

`labReady()`: is there anything affordable & available in the lab? Used for a HUD badge.
```ts
labReady(): boolean {
  if (this.d.research <= 0) return false;
  return RESEARCH_PROJECTS.some((p) => researchAvailable(this.d.lab.done, p.id) && p.cost <= this.d.research);
}
```

Customization methods:
```ts
customCtx(): CustomCtx {
  const ultimate = this.d.badges.includes(ULTIMATE_BADGE);  // check how badges stored
  return {
    research: this.d.lab.done,
    collectionPct: collectionPct(this.d),
    ultimateBadge: ultimate,
    served: this.d.orders.served ?? ...,
  };
}
```

I need to check how the ultimate badge is stored and how orders served is stored. Let me look at save.ts and weekly/specimen to find the badge field and order `served` count.

Let me read save.ts.

Now I need to find how the ULTIMATE badge is stored and how orders served is counted. Let me search for `ULTIMATE_BADGE` usage and orders `served`.

Good. So:
- `d.weekly.badges` holds ULTIMATE_BADGE.
- `d.orders.served` holds lifetime orders served.

Now let me check `collectionPct` signature in collection.ts.

Now I have all the info I need. Let me now write the state.ts additions.

I'll add after the research points section (after `addResearch`), the Research Lab section, and after the weekly mystery specimen section, the Factory Customization section. And modify `creatureIncome`, `offlineEarnings`, `sell`, `fuse`, `binCap`(no).

Let me plan the edits:

### Edit 1: imports
Add to research import block: `ResearchBranch`, `RESEARCH_BRANCHES`?, `isLocked as researchLocked`, `branchProgress`, `RESEARCH_TOTAL_COST`? Actually only import what I use. I'll use `isLocked`, `branchProgress`. Let me decide the state API:
- `researchProjects()` returns RESEARCH_PROJECTS
- `project(id)` returns PROJECT_BY_ID[id]
- `researchDone(id)`, `researchAvailable(id)`, `researchLocked(id)`
- `buyResearch(id)`
- `labReady()`
- `researchEffects()` public
- Maybe branch progress exposed via `research.ts`'s `branchProgress` — the modal can import directly from research.ts rather than state. Actually modals import from game modules already (weekly, etc.). So the modal could call research module functions directly with `state.d.lab`. Let me check how modals use state for weekly — line 1538 `wk.badges.includes(...)`. So modals access `api.state.d`. So I can keep state minimal and let the modal use research.ts functions directly with `api.state.d.lab`.

But cleaner to expose a few state helpers. I'll expose what's needed for gameplay threading plus the purchase, and let the modal read `state.d.lab` and use research.ts directly for rendering. Hmm mixed. Let me expose a decent set on state to keep modals clean: `researchProjects`, `buyResearch`, `researchDone`, `researchAvailable`, `researchEffects`, `researchThemesUnlocked`. And branch progress can be computed in the modal via `branchProgress(state.d.lab, branch)`.

Actually to minimize imports in state and reduce coupling, I'll expose:
- `get lab()` returns `this.d.lab`? That's simple. But then modals can do everything. Hmm but purchase logic should live in state.

Let me expose:
```ts
researchProjects(): ResearchProject[] { return RESEARCH_PROJECTS; }
researchDone(id: string): boolean { return researchDone(this.d.lab.done, id); }
researchAvailable(id: string): boolean { return researchAvailable(this.d.lab.done, id); }
researchLocked(id: string): boolean { return researchLocked(this.d.lab.done, id); }
researchEffect(): ResearchEffects { return this.rx(); }
buyResearch(id: string): boolean {...}
labReady(): boolean {...}
```

Need imports: `isLocked as researchLocked`.

### Edit 2: cache + rx()

Add a private field and method. Where? Near `private dirty`. Add:
```ts
private rxCache: ResearchEffects | null = null;
...
/** aggregated permanent research modifiers (cached until the tree changes) */
private rx(): ResearchEffects {
  return (this.rxCache ??= researchEffects(this.d.lab.done));
}
```
And public `researchEffect()`.

### Edit 3: creatureIncome / offlineEarnings / sell / fuse

- `creatureIncome`: `baseIncome(c) * incomeMultiplier(this.u, this.rx().prodMult) * (this.boosted ? 2 : 1) * this.eventMult(c)`
- `offlineEarnings`: `baseIncome(c) * incomeMultiplier(this.u, this.rx().prodMult)`
- `sell`: `sellValue(c, this.u, this.rx().prodMult)`
- `fuse`: `rollMutation(this.u, shiny, this.storming, rng, this.featuredMut, this.rx().mutAdd)`
- `bonus = isNew ? discoveryBonus(creature, this.u, this.rx().discMult) : 0`

Wait — but baseIncome is also used elsewhere (weakestPod, offlineEarnings). Those don't need research. Fine.

### Edit 4: Belt accessors
Add `get beltMult()`, `get spawnMult()`, `get shinyBonus()` maybe. Let me expose via researchEffect() and let Belt read. But Belt reads per-frame; `researchEffect()` allocates? With cache, `rx()` returns the cached object so no allocation. Good.

Actually simpler: add to state:
```ts
get researchBeltMult(): number { return this.rx().beltMult; }
get researchSpawnMult(): number { return this.rx().spawnMult; }
get researchShinyAdd(): number { return this.rx().shinyAdd; }
```
Hmm, that's a lot. Let me just expose `researchEffect()` and have call sites use `.beltMult`. Belt: `beltSpeed(this.state.u, this.state.researchEffect().beltMult)`. Actually Belt's `get speed()` uses `beltSpeed(this.state.u)`. Let me update.

Let me also check GameScene / PodcastPanel for beltSpeed/spawnInterval/shinyChance/mutationChance call sites.

### Edit 5: customization methods
```ts
// ---------- factory customization ----------
customCtx(): CustomCtx {
  return {
    research: this.d.lab.done,
    collectionPct: collectionPct(this.d) * 100,
    ultimateBadge: this.d.weekly.badges.includes(ULTIMATE_BADGE),
    served: this.d.orders.served,
  };
}
themeUnlocked(id: string): boolean {
  const t = THEME_BY_ID[id];
  return !!t && themeUnlocked(t, this.customCtx());
}
decorUnlocked(id: string): boolean {
  const d = DECOR_BY_ID[id];
  return !!d && decorUnlocked(d, this.customCtx());
}
equipTheme(id: string): boolean {
  if (!this.themeUnlocked(id)) return false;
  if (this.d.custom.theme === id) return false;  // maybe just set
  this.d.custom.theme = id;
  this.dirty = true;
  this.emit('custom');
  return true;
}
toggleDecor(id: string): boolean {
  if (!this.decorUnlocked(id)) return false;
  const list = this.d.custom.decor;
  const i = list.indexOf(id);
  if (i >= 0) list.splice(i, 1); else list.push(id);
  this.dirty = true;
  this.emit('custom');
  return true;
}
theme(): ThemeDef { return THEME_BY_ID[this.d.custom.theme] ?? THEME_BY_ID[DEFAULT_THEME]; }
```
Need `DEFAULT_THEME` import. Or `THEME_BY_ID[this.d.custom.theme] ?? THEME_BY_ID.classic`. I'll import DEFAULT_THEME.

Also `collectionPct` returns 0..1, customize expects 0..100. So `* 100`.

Now `normalize` ensures theme valid, so fallback rarely needed but safe.

Also need to sanitize equipped decor against unlocked? `normalizeCustomize` only filters to known ids. Decor could remain equipped if unlock no longer met (can't happen since collection% monotonic and badges permanent). Fine.

Now, does `emit('custom')` need listeners? The GameScene will listen to 'custom' to restyle the room. I'll add.

Now let me check GameScene for beltSpeed/spawnInterval/shinyChance/mutationChance call sites and how background is built, plus Hud handlers. Let me grep.

Hmm, no matches. Maybe the grep glob didn't work with `src/**/*.ts`. Let me try differently.

Now let me check GameScene background building and Hud handlers. Let me read GameScene's create() and relevant parts, and how makeBackground is used, plus Hud.ts.

Let me read GameScene around create and the handlers, and the makeBackground function in lab.ts, and the Hud.ts file.

Let me read Hud.ts first.

Now let me read GameScene.ts to understand the create flow and API methods.

Let me continue reading GameScene for the API methods (openWeekly, payout, claim methods, exposeDebug, openUpgrades etc.) and the end of file. Let me read from around 340 to end but focus. Let me read 780-1000 (weekly claims) and beyond.

Actually the file is large. Let me read lines 330-1000 selectively. First find method definitions.

Let me read 700-1000 to see the modal openers, payout, claims, and exposeDebug.

Let me read the rest of exposeDebug (1040-end).

Now let me look at the makeBackground in lab.ts to understand how to apply tint/overlay.

The background is a cached texture `bg:WxH`. To apply a theme tint, I can set tint on the background image. But the image is created in GameScene at line 93: `this.add.image(0, 0, makeBackground(this, width, height)).setOrigin(0).setDepth(0);` — it's not stored. I'll store it as `this.bg`.

Theme application: set bg tint = theme.tint (0xffffff = unchanged). Add overlay rectangle with theme.overlay color & alpha, below the belt (depth between 0 and 20). Rainbow theme cycles overlay color.

I'll implement `applyTheme()` in GameScene:
- store `this.bg` image
- create `this.themeOverlay` rectangle at depth 1 (full screen) with alpha
- when theme changes, update tint + overlay.

Decorations: draw simple props. I need to decide how to render decorations. Keep simple: for each equipped decoration, add an image/container at a fixed position. I could draw them using Phaser graphics/shapes since there's no art assets. Let me create simple graphics-based props:
- shelf: a rounded rect "shelf" with small colored blobs
- beacon: a red rotating light (circle + cone) — I'll make a simple circle with a tween rotation
- vats: two bubbling tanks
- trophy: a trophy shape

Given time/complexity, I'll draw simple shapes with Phaser Graphics containers positioned around the room, in the background depth range (depth 5, behind belt at depth 20 but above bg).

Actually decorations placed behind everything would be mostly hidden. Better place them at depth ~15 (behind belt 20 but above bg/overlay). Positions: bottom area of the room. In portrait the pods are at y=1170 and fusion at 450. Hmm.

Let me keep decorations minimal and positioned along the walls: 
- portrait: shelf at top-left area? The HUD occupies top. Let me place decorations in lower-mid region. Actually simplest: place them near the bottom floor, in a row, at depth 15.

Hmm, but I don't want to overthink. The spec says decorations add props to the room. Let me place 4 fixed slots and render whichever are equipped.

Let me define positions per orientation:
- portrait: y around 700 (between fusion panel 450..~1000 and pods 1170). Actually fusion panel is at y=450 center with height ~? Let me check FUSION_H. Actually simpler to place decorations at the fence/floor: near the top of the play area, e.g., portrait y=640, landscape y=560? That might overlap the pods.

To avoid overlap complexity, place decorations behind the background elements in the "wall" region: portrait, a horizontal row near y = 660; but the fusion panel spans a lot.

Alternatively, place decorations at the very bottom floor strip, y ≈ (portrait: height-90 = 1830; landscape: height-40=1040) — behind pods? Pods at portrait y=1170 center; pod panel height PODS_H. Let me check PODS_H and FUSION_H.

Let me just look at PodPanel and FusionPanel quickly for dimensions.

Portrait: fusion at y=450, height 700 → spans 100..800-ish (origin top). Pods at y=1170 height 700 → 1170..1870. So there's a gap between ~800 and ~1170 in portrait (the belt is at 330). Actually the room: belt y=330 (spans ~250..400). Fusion panel 450..1150. Pods 1170..1870.

So portrait free wall space: y 640-ish is inside fusion panel (450..1150). Hmm no free space.

Landscape: fusion at (26,354) size 900x700 → x 26..926, y 354..1054. Pods at (width-930-26, 354) → y 354..1054. Belt y=250. So landscape has free horizontal band y ~ 560..1054 in the middle (between fusion right edge 926 and pods left edge width-956). For width 1920 that's x 926..964 — narrow. Hmm.

Decorations are hard to place without overlapping. Given the constraint, maybe render decorations as small props anchored in the room's upper wall band just below the top HUD but above the belt. Portrait: belt at 330; HUD top rows at y ~ 10..160 (row1) and daily row ~ 176..320. So portrait upper area is full too.

This is getting complicated. Let me reconsider: perhaps decorations should be drawn as small props on the *background wall* at depth just above bg and behind all panels (depth 2), positioned so they peek in gaps. Since panels are opaque and cover most of the screen, decorations would be hidden.

Alternative: render decorations in a dedicated "Factory Customization" preview only (in the modal), and in-game show them subtly. But the spec says decorations add props to the lab.

Let me reconsider the layout. In portrait, the HUD occupies the top ~330px (two rows) but only on the right/left sides partially. Row 1 buttons at right; money panel at left (mx=20, width 400, height 104). So portrait top-left has money panel, top-right has buttons; the center of row 1 (x 420..(width-rb cluster)) is empty. Also row 2 (daily+boost) occupy left ~ up to x ~ 20+344+24+300 = 688; right side of row2 empty (x 700..1080).

Hmm, but belt is at 330 and spans full width with the spawner/recycler on sides.

Honestly, the cleanest approach: place decorations as small "wall props" anchored at fixed spots near the outer edges where nothing else is:
- portrait: right side of the room under HUD row1: x ≈ width-90, y ≈ 200? That's near the weekly/daily buttons.

Let me step back. Given the difficulty and that this is a cosmetic layer, I'll render decorations in the *lower corners* of the screen behind the pod panel? No.

New idea: Draw decorations as a compact "decor strip" in the empty vertical gap the physics doesn't use, at depth 2 (just above background, behind everything). Even if partly covered, the top portion peeks out. But that's ugly.

Better: Place decorations on the left and right edges at mid-height in portrait, where the fusion panel is 900 wide (portrait P_W maybe = width-... let me check). FusionPanel `w = portrait ? P_W : FUSION_W`. Let me check P_W.

Let me check the spec for the exact Factory Customization and Research Lab requirements.

Now I'll wire Sprint 3 into `state.ts`. First the imports.

Now add the rx cache field and method. Add near `private dirty = false;`.

Now thread the research effects into income, offline earnings, sell and fusion.

Now add the Research Lab and Factory Customization sections to state.

Now add the customization section at the end of the class.

Now Thread the belt/spawn/shiny effects. Update Belt.ts.

- `get speed() { return beltSpeed(this.state.u) * this.speedMult; }` → add beltMult.
- shiny: `const sh = shiny ?? Math.random() < shinyChance(this.state.u);` → add shinyAdd.
- spawnT: `spawnInterval(this.state.u)` → add spawnMult.

Note: `rollMutation` in fuse handles mutAdd, but Belt.spawn doesn't roll mutations. Also there may be a place where mutation chance is displayed. Fine.

But careful: `this.state.researchEffect()` allocates? No, cached. It returns the cached object. Good, cheap per frame.

Let me read Belt.ts lines around 100-235.

Let me examine the existing UpgradesModal tabs in modals.ts.

Let me read the UpgradesModal section to see the current tabs.

Let me check available generated icons.

I'll add a distinct "atom" icon for the Lab.

I made an error — let me fix the flask icon and insert the atom icon properly.

I'll continue Sprint 3. First, let me fix the broken `flask` icon in uitex.ts.

Fix the broken flask icon and add an `atom` icon.

Let me verify Painter's `ellipse` and `stroke` signatures.

Let me check the `Path2D` usage - is `path` returning a `Path2D` or a custom type? The `stroke` function takes `(p: Path2D) => void`. And `path()`: let me check. Also `p.stroke((q) => q.ellipse(...))` — does `Path2D` have `ellipse`? Yes, Path2D supports ellipse(x, y, rx, ry, rotation, startAngle, endAngle, anticlockwise). But my call `q.ellipse(48, 48, 34, 14, 0)` would use defaults for the rest. Path2D.ellipse requires: x, y, radiusX, radiusY, rotation, startAngle, endAngle. With only 5 args, startAngle and endAngle would be undefined → NaN. That would fail.

Let me check the `path` helper and how other icons call ellipse in stroke. Looking at line 102: `this.path((p) => p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2))`. So the path callback's `p` is Path2D and they pass full args. So my stroke ellipse needs full args.

Let me fix the atom icon's orbit strokes to pass full angles. Actually wait — is `path()` returning Path2D or a wrapper? Line 102 uses `p.ellipse(x, y, rx, ry, 0, 0, Math.PI*2)` — that matches Path2D.ellipse signature. So it's real Path2D.

So I need to change my atom strokes to:
```
p.stroke((q) => q.ellipse(48, 48, 34, 14, 0, 0, Math.PI * 2), 4, '#dff8ff');
p.stroke((q) => q.ellipse(48, 48, 34, 14, Math.PI / 3, 0, Math.PI * 2), 4, '#dff8ff');
p.stroke((q) => q.ellipse(48, 48, 34, 14, -Math.PI / 3, 0, Math.PI * 2), 4, '#dff8ff');
```

Let me check the `path` function definition and `stroke`.

Confirmed: `stroke` takes `(p: Path2D) => void`, so I need full ellipse args. Let me fix the atom icon.

Now run typecheck to confirm the fixes so far.

There are errors in state.ts at lines 611-619. Let me read that area.

The errors are that `isDone`, `isAvailable`, `isLocked` in research.ts take a `ResearchSave` (with `.done`), not `string[]`. Let me check research.ts signatures.

The summary says research.ts exports `isDone`, `isAvailable`, `isLocked`. Let me check their signatures.

The `isDone`/`isAvailable`/`isLocked` take a `ResearchSave`. In state.ts, `this.d.lab` is a `ResearchSave`. So I should pass `this.d.lab` instead of `this.d.lab.done`. Let me fix those three lines.

Typecheck passes. Let me set up a todo list and read the files I'll modify.

Now let me read Hud.ts to understand how to add the Lab entry point.

Let me check the spec for the Lab entry-point guidance and read the UpgradesModal.

Let me read PHASE 4 start for the Lab entry / UI requirements, and PHASE 13 lines 810-880.

Now PHASE 13 lines around 800-880.

OK. Now let me look at the UpgradesModal to see how it's structured, so I can decide: separate Lab modal, or tab within UpgradesModal.

Let me read modals.ts UpgradesModal section (around line 396 onwards).

Good. I now understand the pattern well. I'll add tabs to the UpgradesModal? Actually no — the Lab is a major system with its own branch tabs. The spec says "Create an attractive visual research interface. It should feel like an actual laboratory."

I think the best approach: add a **new top-level HUD button** for the Lab opening a dedicated `ResearchModal`. And Factory Customization gets its own modal too, reachable from settings or a button.

But there's the HUD crowding problem. Let me reconsider: I could combine Lab + Customize into one "LAB" button with tabs, since customization unlocks are largely research/collection driven and thematically a "factory lab" hub makes sense. But spec separates them.

Hmm, actually a clean solution: make the HUD button open a modal with tabs ['RESEARCH','CUSTOMIZE'] — a "LAB" hub. That's one button. This reduces HUD pressure to just one new button.

But still need to place one new button. Let me solve the placement.

Portrait row 1: settings, dex, upgrades, weekly. That's 4 buttons ending at 458 left edge (with rb=140). Money panel 20..420. Gap 38. No room for a 5th.

Option: Portrait — move weekly off row 1? No, weekly is already there.

Better option: In portrait, put the new LAB button at the right end of the SECOND row, and move the event pill. Actually, the event pill at portrait y=196 is on the second row... The event pill currently sits at (width-230, 196) = (850,196). If I put the lab button at right end of row 2 (center ~990, spans 920..1060) and event pill at 850 spans 710..990 — overlap.

Alternative: Move the event pill further down or make it a narrow strip. Actually the event pill is transient. Let me reposition the event pill to the left side of the second row? No, daily is there.

Hmm, let me reconsider: put lab button on the second row RIGHT end, and move event pill down to y=300? Belt at 330, so event pill 70 tall centered at 300 → 265..335 overlaps belt slightly. Move to y=290 → 255..325. Hmm tight.

Alternatively, keep event pill where it is (portrait 850,196) and place the lab button at the far right of row 1 but shrink... no room.

Let me reconsider the money panel. Could I shrink the money panel from mw=400 to mw=340? Then panel 20..360. Buttons row1: settings 990, dex 836, upgrades 682, weekly 528, lab 374 → left edge 304. Still overlaps 360. Not enough.

What if I reduce rb in portrait to make room? rb currently min(max(132,minBox),148). If minBox is 122 (@390x844, cssTarget=46/0.361=127; @320x568 cssTarget=46/0.296=155 → clamped to 148). Hmm at 320x568 minBox=155 → rb=148. rstep=162. Row1: settings 1060-74=986, dex 986-162=824, upgrades 662, weekly 500, lab 338 → left edge 264. Overlaps panel (20..420). Worse.

So realistically, a 5th button can't fit row 1 with the money panel at 400 wide.

Decision: In portrait, place the LAB button on row 2. Row 2: daily (20..364), boost (388..688 when ads). Put LAB at right end of row 2: center = width-20-recovered... let me place center at width-90 = 990, spans 920..1060. Move the event pill to avoid: event pill portrait currently (width-230, 196). Row2 y = 232, lab button spans y 162..302. Event pill spans y 161..231. Overlap region x 920..990.

I'll move the event pill in portrait to be *below* the second row, or to the middle-left. Actually, let me look: where's free space in portrait? Money panel row1 (y 10..114 / 20..124). Row2 y ~162..302. Belt at 330. Between rows and belt there's little. 

Hmm, what about placing the event pill centered horizontally at the top, but it's transient anyway...

Actually — simpler: place the portrait LAB button *below* the second row? No, belt.

Let me reconsider: maybe don't add a HUD button at all in portrait, and instead reach the Lab from the **Upgrades modal** as a third tab ('FACTORY','PACKS','LAB')? And Customize from **Settings**? Hmm, but then no badge.

Actually wait. Reconsider: Is a HUD button strictly necessary? The weekly hub already has its own modal; contracts give research points. The player needs to find the Lab. 

Let me reconsider the cleanest option that respects "Do not create an overwhelming interface": **Add the Lab as a tab in the UpgradesModal** (which is already the "spend resources on permanent progress" hub, opened by the wrench button). Rename tabs to `['FACTORY', 'SCHOOL', 'PACKS', 'LAB']`? Too many.

Hmm, actually the existing tabs are 'FACTORY' (upgrades) and 'RESEARCH' (part packs). The part-packs tab is called RESEARCH but it's really "part packs". Confusing naming! The new Lab is the real research.

Given the confusion, maybe: keep Upgrades modal with 'FACTORY' and 'PACKS' tabs (rename RESEARCH→PACKS), and add a dedicated LAB button. But HUD crowding...

OK let me just solve HUD crowding properly. Let me re-examine: the real issue is only portrait. In portrait I'll use two rows already. What if the LAB button goes on the second row, and I move the ad-boost button down or shrink? 

Portrait row 2 ideal: [daily 344][boost 300][lab 140] → total 344+300+140 = 784 plus gaps 24*2 = 832, starting at mx=20 → ends at 852. Width 1080. Fits! (20..852). So:
- daily center 192 (20..364)
- boost center = 364 + 24 + 150 = 538 (388..688)
- lab center = 688 + 24 + 70 = 782 (712..852)

Event pill at portrait (width-230=850, 196): spans 710..990 x, 161..231 y. Lab button 712..852, 162..302 → overlap 712..852 & 162..231. Overlap!

Move event pill. Let me move the portrait event pill to below row 2: y = 300? Or better, since it's transient, place it at (mx+160, 176) same as landscape? Landscape uses (mx+160, 176) = for portrait mx=20 → (180,176). That's over the daily button (20..364, 162..302). Overlap.

Alternatively place the event pill centered at the very top center? Row1 money panel is 20..420, buttons 458..1060. Free top area x 420..458 (tiny). No.

Hmm. Where IS free in portrait for the event pill? Let me reconsider — actually the event pill could go right below the belt? No, that's the play area.

Let me reconsider: maybe the event pill should be moved to y = 296 and made to sit between row2 (ends 302) ... no.

OK different approach: Move the event pill to the *bottom* of the play area / near the top of the fusion panel? Hmm.

Actually, maybe the simplest: the event pill is transient (only during mutation storm / belt event). I can place it OVER the belt area? No, it'd cover parts.

Let me look at what's below. Belt at y=330. Fusion panel / pods below. In portrait the belt spans most of the width. Hmm.

Alternative: shrink the event pill and place it in the top-center gap. Actually the money panel is at mx=20 width 400, so top-left. The top row buttons occupy the right. Actually there IS a gap: the money panel top area at x 420..458 is tiny.

New idea: In portrait, place the event pill ABOVE the belt but span the full width as a slim bar at y=316, height ~46, centered. Below row2 (302) and above belt (330)? Only 28px gap. Too tight.

Let me reconsider row positions. Row1 height: panel is 104 tall at y=10 → but buttons y = rb/2+10 = 80, height rb=140 → 10..150. Hmm wait panel y=10 origin top → 10..114. Buttons center y=80 → spans 10..150. So row 1 occupies y 10..150. Row 2: y=80+140+12=232 → spans 162..302. Belt at 330. 

If I move row 2 up a bit: row2 y = 158 → spans 88..228? That overlaps row1 (10..150). No.

What if rows use smaller buttons? Not worth it.

Alternative: Put the LAB button on row 1 but REMOVE the money panel width or reposition money to be smaller. Actually — what if the money panel moves to a *second* line? Hmm.

Honestly, the cleanest fix: In portrait, move the LAB button to the row-1 area by relocating the **event pill** and keeping 5 buttons... no, geometry says no.

Let me just check: could I make portrait row-1 buttons slightly smaller (rb ~ 120) so 5 fit? 5 buttons * 120 = 600 + 4 gaps*14=56 → 656. Right cluster 656 wide → from 1060 leftward → 404..1060. Money panel 20..420 → overlap 404..420. Ugh, 16px. Shrink panel to 380 → panel 20..400. Then 404..1060 fits with 4px gap. Very tight but works. But rb=120 → at 320x568 cssScale 0.296 → 120*0.296 = 35.5 CSS px. Below the 46 target! Bad for touch.

OK so touch targets matter more. Keep rb≥132.

Final decision: **Portrait**: LAB button on row 2, positioned at right end (center ~990), and **move the event pill** in portrait to a spot that doesn't conflict. Let me find a spot: What about directly under the money panel on the LEFT of row2? Row2 left is daily (20..364). No.

Hmm, what about the event pill going to the *right* of row1 money... no.

Let me reconsider: Is the event pill really at (width-230, 196)? That places its center at x=850. With the LAB button at row2 right (center 990, spans 920..1060), and boost at 388..688: the event pill at 850 (710..990) overlaps lab partially.

I could move the event pill to center x=780 (spans 640..920)? Still overlaps lab (920 boundary, ok just touching) and boost (388..688 → overlap 640..688). Hmm.

Event pill is 280 wide. Row2 from 20..688 is occupied by daily+boost (if ads) or 20..364 (no ads). If ads exist, row2 free from 688..1080 → 392 wide. Event pill 280 fits at center 688+24+140 = 852 → 712..992. That's exactly where I wanted lab (712..852). Conflict again.

So row2 can hold EITHER the event pill OR the lab button on the right, not both.

Resolution: Move the event pill to the **third** line? No space (belt 330).

New resolution: **Place the LAB button in row 1 far-left area is impossible; place the event pill elsewhere entirely.**

Where does the event pill actually make sense? It shows "STORM 12s". It's transient. I could place it at the top-center gap between money panel and buttons... not enough.

Hmm, wait — actually, maybe I'm overcomplicating. What if the LAB button is placed in the **bottom-right** of the screen, near the panels? Let me look at GameScene layout to see what's at the bottom.

Let me read GameScene.ts to understand the full layout.

Actually, let me step back and reconsider the requirement. The spec doesn't mandate a specific HUD button. It says the Lab should not overwhelm new players and should be introduced at an appropriate point. 

Given all this, a clean and defensible design: **Integrate the Research Lab into the existing Upgrades modal as tabs**, replacing the misleading 'RESEARCH' part-pack tab. Specifically:
- Tabs: `['FACTORY', 'PACKS', 'LAB']`? That's 3 tabs at width 640 each = 1920 > modal width 1000 (portrait). No.

Hmm, tabs width 640 each. For 2 tabs = 1280 > 1000 portrait. Wait the existing tabs use width 640 for 2 tabs in a 1000-wide portrait modal?? Let me check the Tabs widget — maybe 640 is total width, not per tab. Let me check.

Actually `new Tabs(scene, w/2, 100, ['FACTORY','RESEARCH'], 640, cb)` — the 640 is likely the total width of the tab bar, split among tabs. Let me verify by reading widgets.ts Tabs.

Let me read widgets.ts.

The Tabs width `w` is the total bar width, each tab = min(300, (w-(n-1)*14)/n). So 640 for 2 tabs → each = min(300, (640-14)/2=313) = 300. OK so tabs are 300 wide each.

Now, decision on the Lab entry. I'll reconsider given the ability to use modal tabs.

Given the HUD crowding in portrait, I'll implement the Research Lab as a **tab inside the UpgradesModal**. The UpgradesModal is the natural "permanent progression" hub opened by the wrench. I'll rename tabs to `['FACTORY', 'PACKS', 'LAB']` — wait 3 tabs at 300 each + gaps = 928. Portrait modal width 1000 → fits (928 < 1000). Landscape modal width 1480 → fits.

Hmm, but the tabs widget width param — for portrait it's 640. With 3 tabs of 300 each, we'd need ~928. Let me pass w=940 for the Tabs. In portrait modal width 1000, content width 1000, so a 940-wide tab bar centered fits. Good.

But wait — this changes the existing 'RESEARCH' tab (part packs) naming to 'PACKS'. Minor and arguably a readability improvement. But is it within scope? The task says "Add a HUD entry point for the Lab". Changing tab names is a small refactor. Alternatively keep 2 tabs and make 'RESEARCH' the actual lab, moving part packs into the FACTORY tab. Hmm, that's more invasive.

Actually, hold on. Let me reconsider — a dedicated Lab modal is better for the "feels like a laboratory" requirement and for a HUD badge. And the spec PHASE 6 customization is separate.

Let me just solve the HUD geometry with a clear decision:

**Portrait**: Add the LAB button on **row 2, far right** (center = width - 20 - rb/2). Move the **event pill** to avoid overlap. Since the event pill is transient, I'll move it in portrait to sit **just under the money panel, left side, at y where it's clear**... but daily is there.

Hmm, actually — what if the event pill in portrait is placed at the TOP-LEFT *below* money panel? Money panel is 10..114 (panel). Row2 daily at 162..302. Between 114 and 162 there's 48px. Event pill is 70 tall. Doesn't fit.

OK what about making the event pill appear at the **center of the screen near the belt**, like a floating toast at y=... Actually the belt is the main play area; a toast overlapping the belt briefly is acceptable and common. But it might cover parts.

Hmm, let me reconsider. Actually, maybe simplest: move the event pill to the **bottom area**. Let me look at GameScene to find the layout (where fusion panel etc. are in portrait).

Let me read GameScene.ts.

Now I have full GameScene context. Let me decide the design and implement.

Decision: 
- Add a **dedicated Lab button** to the HUD (atom icon).
- Add a **LAB modal** with two tabs: ['RESEARCH', 'CUSTOMIZE'] — a "LAB" hub. Actually, let me name it "LAB" and tabs ['RESEARCH','DECORATE']? Hmm.

Actually to keep scope focused and match spec PHASE 4 (Lab) and PHASE 6 (Customization) as separate items, but minimize HUD changes: one button "LAB" opening a modal with tabs `['RESEARCH', 'DESIGN']`.

Hmm, but let's keep it simpler and clearer: One HUD button → `LabModal` with tabs `['RESEARCH', 'CUSTOMIZE']`.

That is one new HUD button. Now placement.

Portrait placement problem remains. Let me re-examine portrait row 2 with the ad boost. Row 2: daily (20–364), boost (388–688). Free from 688–1080 (392 wide). A round button (140) at right end: center = width-20-70 = 990 → 920..1060. Free gap 688..920 is empty. Event pill at (850,196) spans 710..990 → overlaps lab (920..990). 

Solution: move the portrait event pill to be centered in the free gap, i.e. center x ≈ 800 (688..920 → center 804, width 280 → 664..944). Overlaps 688..944 partially with lab (920..944). Hmm 24px overlap.

Alternative: shrink event pill in portrait? It's panelTex 280x70 built in Hud. I could make portrait pill 200 wide at center = 688+24+100=812 → 712..912, clear of lab (920). But event pill width is computed in Hud constructor (fixed 280). I can adjust.

Hmm, wait — actually, is the event pill really needed at row 2's y? It's at y=196. Row2 buttons span y 162..302. So the pill (161..231) is vertically within row 2. Yes.

OK here's a cleaner idea: **Move the portrait event pill to the LEFT column area under the money panel** — no.

Alternatively: place the portrait LAB button at the far right of row 1 by moving the **weekly** button to row 2. But then row 2 has daily, weekly, boost, lab → crowded.

Hmm, let me reconsider: What if instead of a separate HUD button, the Lab is a third tab in the Upgrades modal? Given the Upgrades modal is already the "permanent progression/spend" hub and has a badge (!) on the HUD already. The spec says "Do not create an overwhelming interface for new players." Having the Lab as a tab in Upgrades is actually LESS overwhelming and requires no HUD geometry change. And I can still show a badge when research is affordable via `hud.badge` (canAffordSomething) — actually I can extend `canAffordSomething()` to include affordable research, so the existing wrench badge lights up.

That's clean! Tabs: `['FACTORY', 'PACKS', 'LAB']`. Rename the mislabeled 'RESEARCH' (part packs) → 'PACKS'. Hmm, but renaming might confuse users who knew it as RESEARCH. But it's more accurate. Actually wait — maybe keep 'RESEARCH' for packs is bad now that there's a real research lab. Renaming to 'PACKS' is a genuine improvement and avoids confusion.

Hmm, but the spec explicitly lists "Factory Customization" as a separate thing too. Where does customization live? I could add it as a 4th tab, or put it in Settings, or in the Dex. 

Given "Factory Customization": it's about the factory room appearance. Natural home: a HUD button or the Settings modal, or a tab in Upgrades. 

Let me reconsider: 4 tabs ['FACTORY','PACKS','LAB','STYLE'] at 300 each = 1236 > portrait modal 1000. Doesn't fit. Tabs would need to be smaller (min((940-3*14)/4=224) = 224 wide) — the Tabs widget uses min(300, ...) so 224. Text like 'FACTORY' at size 32 in a 224-wide button — probably fits (~180px). OK might work but tight and less touch-friendly.

Alternatively portrait tab size is 124 tall; labels up to 224 wide. 'FACTORY' 7 chars * ~18px = 126px at size 32. Fine.

Hmm, but 4 tabs is a lot.

Let me step back and think about what gives the best result with least risk:

**Plan**: 
- Dedicated **LAB button** in the HUD (atom icon) opening `LabModal` (tabs RESEARCH / CUSTOMIZE).
- Solve portrait geometry by placing the Lab button on **row 2, right side**, and adjust the event pill position to avoid overlap.

Actually, you know what, let me reconsider the portrait second row more holistically. Currently:
Row 2 (portrait): DAILY (344 wide, 20–364), [2x CASH boost 300 wide, 388–688 if ads].
Free: 688–1080.

I'll place LAB round button at center x = dailyX + dailyW/2 + 24 + ... no. Let me place it at the RIGHT end: center = width - 20 - rb/2.

Then move the event pill: In portrait, set pill center to x = width - 20 - rb - 30 - 140 = ... Let me just place the event pill ABOVE row 2? No space.

Hmm, actually, what if in portrait the event pill goes to y = 430 (just below the belt at 330)? Belt is 330; the fusion panel starts at portrait fusionPos [0,450,1] with FUSION_W=900? Let me check FUSION dims. `FUSION_W=900, FUSION_H=700`. Portrait fusionPos = [0,450,1]. Hmm panel W 900 centered? x=0 means origin-left? Let me check FusionPanel constructor. Actually fusionPos[0]=0 in portrait — likely the panel is 1080 wide (P_W=1080) per summary. So fusion panel spans y 450..1150 in portrait. Belt at 330. Below belt 330..450 is a 120px band. Could place event pill at y=390 (355..425). That's clear of belt (belt surface thickness?) and clear of all HUD rows. And x centered. That seems good!

But wait, is that band used? The fusion panel top is 450. So 355..425 is free. Let me place portrait event pill at y=390.

Hmm, but actually the banner (showBanner) appears at y=420 in portrait — overlapping. The banner is at depth 2500, transient. Eh, they could overlap but both transient. Acceptable but not ideal.

Alternatively, keep event pill where it is and instead place the LAB button differently.

You know, let me reconsider: what if the event pill in portrait is moved to just below the money panel, at (mx+160, 176)? For portrait mx=20 → (180,176) → spans x 40..320, y 141..211. But that's over the money panel's lower area? Money panel is 20..420, y 10..114 (104 tall). So y 141..211 is below the panel, over row2's DAILY button (20..364, 162..302) → overlaps.

Ugh, everything overlaps in portrait because rows are packed.

OK, decision: place the portrait event pill in the free band below the belt: center (width/2, 392). Let me verify belt visual extent. Belt at y=330; the belt surface tile sprite probably has height ~60-90. Let me check Belt constructor for the surface height.

Let me read the Belt constructor.

Belt frame extends from y-14 to y+82 (fillRoundedRect x0-6, y-14, h=96). Belt at y=330 → 316..412. So below belt, free from ~412. Fusion panel at 450. So band 412..450 is 38px. Too small for a 70px pill.

Also the belt has rollers at y+36=366 and the "teeth" at y+62..72 = 392..402. So the belt occupies 316..412.

The band 412..450 (38px) isn't enough.

OK. Different approach entirely for the event pill in portrait: Put it in the **top row area but as a slim bar**. Hmm.

Actually — hold on. Let me reconsider whether the event pill even needs to avoid the lab button at all if I place things smartly.

Portrait row 2: daily (20–364) + boost (388–688). That leaves 688–1060 (372 wide) free. The lab round button (140) can go at the right end: 920–1060. Remaining free 688–920 = 232 wide. Event pill is 280 wide — doesn't fit in 232.

What if I make the portrait event pill narrower, say 210 wide? Then place it centered at 688+24+105 = 817 → 712..922. Just touches lab (920). Make pill 200 → 717..917. OK fits with 3px gap. Tight but fine. Actually, let me place with more margin: pill width 196, center at 688+20+98=806 → 708..904. Gap to lab (920) = 16px. 

Hmm, but making the pill narrower might clip text "MUTATION STORM 30s". The pill text size is 24, and eventText is at x=18 (left-aligned), icon at x=-110. So the pill is laid out with icon at left (-110) and text right of center. With width 200, icon at -110 would be near the left edge (-100). Slightly off but maybe ok. Let me instead reposition icon/text relative to width.

This is getting fiddly. Let me simplify: **Move the portrait event pill to the second row's far-left continuation? No.**

Cleanest robust solution: In portrait, place the event pill **directly under the money panel** but shift row 2's daily button down? No...

Hmm, actually, wait. Let me reconsider the whole portrait HUD. What if I move the ad-boost button out of row 2 (e.g., integrate into the daily modal or place it below)? Then row 2 = daily (20–364) + lab (920–1060) → free 364–920 (556 wide). Event pill (280) centered at 364+24+140 = 528 → 388..668. Fits nicely, clear of daily (364) and lab (920).

But removing the boost from the HUD degrades the ad feature visibility. Not great.

Alternatively: keep boost, and place the LAB button on row 2 but position the event pill ABOVE the lab button... no space above (row 1 is there).

OK final approach — I'll place the portrait event pill in the left area *between* row 1 and row 2 won't fit...

Let me rethink from scratch: maybe put the LAB button NOT on the HUD but keep the HUD as-is, and add the Lab as a tab in the Upgrades modal. This is the lowest-risk, cleanest solution. The badge already exists on the wrench. I'll:
- Rename Upgrades tabs from `['FACTORY','RESEARCH']` to `['FACTORY','PACKS','LAB']` (3 tabs, 300 each + gaps = 928, fits in portrait 1000 and landscape 1480).
- `show(i)`: 0→buildUpgrades, 1→buildPacks (renamed from buildResearch), 2→buildLab.
- Add `STYLE` (customization) as a 4th tab? 4 tabs = 300*4+3*14 = 1242 > 1000 portrait. So would need smaller. Let me instead put customization in the **Settings modal** (rename to a "CUSTOMIZE" entry?) or in the Dex.

Hmm. Actually, Factory Customization is a significant feature (spec PHASE 6, priority MEDIUM-HIGH) and deserves visibility, not burial in settings.

Let me reconsider: What about giving Customization its own HUD button too and making the tab approach handle Lab? That's 2 new buttons — worse.

Alternative: Combine Lab + Customization in one modal "THE LAB" with tabs ['RESEARCH','CUSTOMIZE'] and give it ONE HUD button. Then HUD needs +1 button (which we established is the geometry problem).

Hmm OK. Let me just carefully solve the geometry once and be done. I'll do this:

**Portrait HUD:**
- Row 1: settings, dex, upgrades, weekly (unchanged).
- Row 2: daily (20–364), lab (right end, 920–1060), boost (between: 388–688).
- Event pill: move to x-center computed to sit in the gap between boost and lab: gap 688..920. Pill width 280 → place center at 804 → 664..944; overlaps boost(688) by 24 and lab(920) by 24. 

Reduce pill to width 240 → center 810 → 690..930; overlaps lab by 10. width 220 → 700..920 exactly. OK.

I'll make the portrait event pill width 220 and reposition. Text "MUTATION STORM 30s" at size 24 ≈ 18 chars * 12 = 216px... too wide. Hmm. The pill text uses `size: 24`. "RUSH 20s" is short. But storm label "MUTATION STORM 180s"? Actually event lasts 30s so "MUTATION STORM 30s" ~ 18 chars. At size 24 Fredoka, avg char width ~13 → 234px. Plus icon. So 220 too small. Need ~300+.

OK so the pill needs ~320 wide to be safe. There's no room.

New idea: **Shorten the event pill labels.** Currently storm label passed is 'STORM', rush is 'RUSH'. Wait, `hud.update(dt, left, this.eventKind === 'storm' ? 'STORM' : 'RUSH')`. And `eventText.setText(`${stormLabel} ${Math.ceil(stormLeft)}s`)` → "STORM 30s". So it's short! ~8 chars → ~110px. Plus icon at -110. So pill 280 is generous. 

Great — so the pill text is short ("STORM 30s"). So width 200 is fine if I reposition the icon. Let me look: pill image centered at 0, 280x70. eventText at (18,0) left-aligned → starts at center. eventIcon at (-110, 0) scale 0.5 → 48px. So icon at x -110 (left third), text starting at +18. With width 280, left edge -140. Icon at -110 is 30px from left edge. Fine.

If width 200, left edge -100, icon at -110 would be 10px outside! Need to move icon to about -70.

I'll parametrize the pill: compute pillW and place icon at -pillW/2 + 40, text at -pillW/2 + 78... Actually let me keep it simple: I'll make the pill width and inner layout depend on portrait.

Hmm, this is a lot of fiddling in Hud.ts. Let me just do it cleanly.

Actually — hold on. Let me reconsider ONE more time. There's a much simpler option I keep dancing around:

**Put the LAB button on portrait row 2 at the right end, and move the event pill DOWN and to the LEFT into the row-2 free gap — but make the event pill overlay the DAILY button's right portion?** No.

Alright, actually simplest of all: **The event pill doesn't need to be in the HUD rows at all.** I can place it centered horizontally at the TOP of the screen, ABOVE the belt but where the top rows are... no.

OK you know what, let me just reconsider: maybe place the event pill at the very bottom of the screen in portrait, e.g., y = height - 60 = 1860. What's there? Pods at 1170. PodPanel height 700 → 1170..1870. Hmm pods fill that. 

Portrait layout: belt 330, fusion panel at y=450 (height ~700 → 450..1150), pods at 1170..1870. So the bottom is full.

OK, the pill really only fits in the HUD band.

FINAL DECISION: I'll place the LAB button on portrait **row 2 at the right end**, and reposition the portrait event pill to sit in the row-2 gap between daily/boost and lab, with a smaller width. Since labels are short ("STORM 30s"), width 210 works. I'll adjust the pill's internal icon/text offsets for the narrower portrait pill.

Wait, actually — even simpler and cleaner: I realize I can just move the event pill to **the row-1 area on the far left, below the money panel**? No.

Hmm, hmm. Let me reconsider: what if in portrait I put the LAB button on row 1 by moving the **WEEKLY** button to row 2? Then:
- Row 1: settings, dex, upgrades, lab.
- Row 2: weekly(round 140), daily(344), boost(300).

Row 2: weekly at 20..160 (center 90), daily at 184..528, boost at 552..852. Total ends 852 < 1080. Then the RIGHT part of row 2 (852..1080 = 228) is free for the event pill (280? no, 228). Hmm still tight. But event pill labels are short → 210 fits.

Alternatively Row 2: daily (20–364), weekly (388–528), boost (552–852). Free right 852..1080 (228).

And row 1: settings(920..1060), dex(766..906), upgrades(612..752), lab(458..598). Money panel 20..420. Fits! (458 > 420). 

So: move weekly to row 2 and add lab to row 1. Then event pill goes to row-2 right area with width ~210.

Hmm, that reshuffles the HUD more.

Honestly, both approaches require the event pill to shrink. Let me just shrink the pill modestly and place it carefully.

Let me go with: **Row 1 stays (4 buttons), add LAB to row 2 right end, shrink portrait event pill to 240 wide and place at center = (688 + 920)/2 = 804 → 684..924. Overlap with boost (ends 688) by 4, with lab (starts 920) by 4.** Ugh, need pill ≤ 224 for a clean 8px gap on each: gap 688..920 = 232; pill 216 centered at 804 → 696..912. Gaps 8 each side.

Pill 216 wide, text "STORM 30s" at size 24 ≈ let's estimate Fredoka-ish bold: 9 chars, maybe 12px avg = 108px. Fits in 216 with icon. Icon at left: I'll set icon x = -216/2 + 38 = -70; text at x = -216/2 + 74 = -34 (left-aligned). 

Hmm, but the pill is created once in constructor with fixed 280. I'll compute pillW based on portrait.

OK, I'll implement. But wait, there's a subtlety: the boost button only exists when ads are available. If no ads, row 2 = daily (20–364) + lab (920–1060), free 364..920 (556). Then the event pill at 804 (696..912) is fine too. Good — consistent placement works in both cases.

Now, what about LANDSCAPE? Add LAB round button. Row 1 landscape currently ends at x after weekly = 1032 (from earlier calc). Lab at 1032-61=971 → spans 910..1032. Free row-1 space from money panel (ends 650) to 910. Boost is at row 2 (y=172). So lab fits fine in landscape row 1. 

But wait: in landscape, do we have a badge position for lab? I'll add `labBadge` similarly.

Also landscape event pill at (mx+160, 176) = (410,176). Money panel 250..650, y 10..106ish. Landscape buttons row1 y = max(68, bh/2+10). bh=122 → 71. spans 10..132. Event pill at y=176 → 141..211; boost at (810,172) 685..935, y 122..222. Event pill 410 (270..550). No overlap with boost (685). Money panel ends 650 at y 10..~106; pill at 141..211 y → no overlap. Good. Lab button in row1 at 910..1032, y 10..132. No overlap with event pill. Good.

So landscape is fine without changes except adding the lab button.

Alright, let me now implement. Steps:
1. Hud.ts: 
   - `HudHandlers` add `lab: () => void; labReady: () => boolean;`
   - Add `labBtn`, `labBadge`.
   - Portrait: place lab on row 2 right end. Adjust event pill width for portrait.
   - Landscape: place lab on row 1 (after weekly).
   - `update()`: `this.labBadge.setVisible(this.handlers.labReady())`.

2. GameScene.ts:
   - Wire handlers `lab: () => this.openLab()`, `labReady: () => this.state.labReady()`.
   - Add `openLab()` → `new LabModal(this)`.
   - Add theme/decor rendering: `applyTheme()`, decorations, subscribe to `state.on('custom')`.

3. modals.ts:
   - Add `LabModal` class with tabs ['RESEARCH','CUSTOMIZE'].
   - Add GameApi methods.

4. preview/ff-research.mjs.

5. Report.

Now for theme rendering. Let me look at lab.ts makeBackground to see how to apply theme.

Let me read lab.ts.

Now let me read `customize.ts` to see the exact shape of THEMES/DECORATIONS (tint/overlay fields).

Now let me check the state.ts customization methods and the research methods once more (already added). Let me read the relevant state.ts section around 570-720 to see the full set of methods.

Let me see the customize methods in state.ts.

Now I'll add the Lab HUD entry point. First the handlers and fields.

Now the layout: add the Lab button and adjust the event pill.

Now I'll insert the lab button after the landscape weekly block (line 124), before the boost block. And I need boostX accessible for the event pill's horizontal placement. Let me restructure: compute boostX/boostW into outer-scope variables.

Let me rewrite lines 126-157.

Plan:
- Introduce `let boostRight = dailyX + dailyW / 2;` before the ads block; if ads, boostRight = boostX + bw/2.
- Lab button after weekly block.

Let me do it in two edits.

Edit A: insert lab button block after line 124 (`}`).
Actually, I want lab button placed after the landscape weekly, and before boost. Insert:

```ts
    // Research Lab: joins the second row on phones (its top row is already full
    // with the money panel), and the top row on desktop.
    const labW = type? ...
```
Let me write:
```ts
    // Research Lab: on phones it takes the right end of the second row (the top
    // row is full), on desktop it joins the top row after the weekly hub.
    const labX = portrait ? width - 20 - rb / 2 : x - rb / 2;
    const labY = portrait ? dailyY : y;
    this.labBtn = new Button(scene, labX, labY, { w: rb, h: rb, round: true, color: 0x2fb6c8, icon: 'icon:atom', iconSize: Math.round(rb * 0.62), onClick: h.lab });
    this.add(this.labBtn);
    this.labBadge = this.makeBadge(labX + rb * 0.31, labY - rb / 2 + 8);
    if (!portrait) x -= rstep;
```

Edit B: boost block + event pill.

Let me write it:
```ts
    let gapStart = dailyX + dailyW / 2;
    if (adsAvailable) {
      const bw = portrait ? 300 : 250;
      const boostX = portrait ? dailyX + dailyW / 2 + 24 + bw / 2 : mx + 560;
      const boostY = portrait ? dailyY : 172;
      this.boostBtn = new Button(...);
      this.add(this.boostBtn);
      if (portrait) gapStart = boostX + bw / 2;
    }
    // event pill (mutation storm etc.) — parked below the top bar, on the left in
    // landscape (clear of the right-hand control cluster) and tucked into the gap
    // between the second-row controls and the Lab button in portrait.
    const pillW = portrait ? Math.max(150, Math.min(208, labX - rb / 2 - gapStart - 24)) : 280;
    const ex = portrait ? (gapStart + (labX - rb / 2)) / 2 : mx + 160;
    const ey = portrait ? 196 : 176;
    this.eventPill = scene.add.container(ex, ey);
    const pill = scene.add.image(0, 0, panelTex(scene, pillW, 70, 'card')).setTint(0xd0b0ff);
    this.eventText = txt(scene, -pillW / 2 + 66, 0, '', { size: portrait ? 22 : 24, color: '#ffffff' });
    this.eventIcon = scene.add.image(-pillW / 2 + 34, 0, 'icon:storm').setScale(0.5);
    ...
```

Wait — the original eventText was at x=18 (centered-ish, left origin default? txt default origin 0.5?). Let me check `txt` default origin. In theme.ts. The original `txt(scene, 18, 0, ...)` — if origin is 0.5, text centered at 18. Hmm. Let me check theme txt default.

Let me check.

`txt` defaults origin 0.5 (centered). So original eventText at (18,0) centered → text centered at x=18. And eventIcon at (-110,0) scale 0.5 → 48px wide, centered at -110 → spans -134..-86. Pill 280 → -140..140. So icon near left, text centered at +18.

So for pillW, I want icon at left (-pillW/2 + 40) and text centered around -pillW/2 + 40 + 24 + textW/2... Actually simpler: icon at -pillW/2 + 34, text centered at -pillW/2 + 34 + 30 + (textW/2). Since text width varies, better to keep text center at a fixed position: put icon left and text center at pillW/2 - 40? Hmm.

Actually, let me mimic original proportions: for pillW=280, icon at -110 (= -pillW/2 + 30), text center at +18 (= -pillW/2 + 158 ≈ pillW*0.56 - ...). Hmm, the icon at -110 is -pillW/2+30, and text center +18.

For pillW=208: icon at -208/2+30 = -74. text center: keep text roughly centered between icon and right edge: icon ends at -74+24 = -50; right edge 104. Center of text area = ( -50 + 104)/2 = 27. So text center at +27. Let's use text x = pillW/2 - 78 = 104-78 = 26. Good ≈27.

Let me generalize: `textX = pillW / 2 - 78` → for 280: 140-78 = 62. Hmm original was 18. Not matching. Whatever, close enough; for a wider pill text sits more to the right. But for "STORM 30s" short text, fine either way. Actually the text should be centered-ish in the pill for aesthetics. Let me just center the text in the leftover space:

`iconX = -pillW/2 + 34`, icon half-width 24 → icon right = -pillW/2+58. `textX = (-pillW/2 + 58 + pillW/2)/2 = 29`. So text center at +29. That's independent of pillW! Nice. So text x = 29, icon x = -pillW/2+34.

For original 280: icon -106, text 29. Close to original (-110, 18). Fine.

Actually let's double-check text won't overflow: pill half = 104, text center 29, so text extends to 29 + textW/2. For "STORM 30s" textW ≈ 110 → 29+55 = 84 < 104. Good. For "RUSH 20s" shorter. Good.

Now, what if adsAvailable is false? Then gapStart = dailyX + dailyW/2 = 364, labLeft = 920. pillW = min(208, 920-364-24=532) = 208. ex = (364+920)/2 = 642. Good.

If ads available: gapStart = 688, labLeft = 920 → pillW = min(208, 232-24=208) = 208. ex = 804. Good.

Also min gap: what if screen is different? portrait width is always 1080 (fixed logical). Actually the logical canvas is fixed 1080×1920 portrait. So width=1080 always in portrait. Good, geometry is fixed.

Wait — is the canvas fixed at 1080x1920? Yes: "Fixed logical canvas: portrait 1080×1920". And Scale.FIT scales it. So Hud geometry is deterministic. 

Landscape: width=1920 always. Good.

So `const { width } = scene.scale;` gives 1080 or 1920. Great, geometry deterministic.

Now let me also verify lab button in portrait at labX = 1080-20-70 = 990, spans 920..1060. Good.

Let me apply edits.

Now update `update()` to include labBadge visibility, and also update eventIcon display size (currently `setDisplaySize(50,50)` which is fine).

Let me add `this.labBadge.setVisible(this.handlers.labReady());`.

Wait, there's an issue: `icon:belt` — is there a `belt` icon in ICONS? The event pill uses `icon:belt` for RUSH. Let me check the ICONS map includes 'belt'. From the summary's list: `close, trophy, sell, pod, storm, gift, share, head, body, legs, claw, night, book, wrench, gear, tv, music, sfx, flask`. I don't see 'belt'! But the existing code already used 'icon:belt' — so it must exist or is pre-existing bug. Let me check the full ICONS list.

Actually the summary list may be incomplete. Let me grep.

Good — `belt`, `spawn`, `luck`, `mutation`, `income`, `bins`, `claw`, `night`, `book`, `wrench`, `gear`, `tv`, `music`, `sfx`, `flask`, `atom`, `head`, `body`, `legs`, `close`, `trophy`, `sell`, `pod`, `storm`, `gift`, `share`. Great, `belt` exists and `atom` is added.

Now let me wire GameScene: add `lab: () => this.openLab()`, `labReady: () => this.state.labReady()`, and openLab.

Also add theme/decor application.

Let me now think about the theme application in GameScene.

Approach:
- Keep a reference to the background image: `private bgImage!: Phaser.GameObjects.Image;`
- `applyTheme()`: sets `bgImage.setTint(theme.tint)`, and manages an overlay rectangle `themeOverlay` with `theme.overlay` color and `overlayAlpha`, ADD blend; if rainbow, add an update cycle.
- Decorations: draw props. I'll add a container `decorLayer` and draw simple graphics-based decorations (shelf, beacon, vats, trophy) positioned in the room.

Since I'm drawing decorations procedurally, I should keep it simple but recognizable:
- `shelf`: a wall shelf with a couple of creature silhouettes.
- `beacon`: a rotating warning light (circle + cone) that rotates.
- `vats`: bubbling specimen tanks.
- `trophy`: a gold trophy on a pedestal.

Where to place? The room has: belt across at beltY, fusion chamber center-ish (portrait: x 0..1080? fusion at y450; landscape: fusion at x26,y354 left, pods right). Decorations should sit on walls/background, not cover gameplay. Safe spots:
- Beacon & trophy: top area near the ceiling / floor corners.
- Shelf: wall area.
- Vats: floor near bottom.

Hmm, in portrait the play area is packed: belt at 330, fusion 450..1150, pods 1170..1870. There's the floor at very bottom (h-26). And the top band above the belt is HUD.

Safe decoration positions:
- portrait: left/right margins at the belt level? The belt spans full width. Hmm. The area between belt (ends ~412) and fusion (450) is thin.
- Actually the background wall behind everything: decorations behind gameplay elements (depth between background 0 and belt 20) would be visible at the edges. E.g. wall lamps near the top corners, floor props at the sides.

Let me place decorations at low depth (e.g., depth 5, above bg=0 but below belt=20 and panels=50), positioned at the screen edges so they're visible but don't obstruct:
- `beacon`: top-center-ish at (width*0.5, beltY-140)? That's over the spawner area. Hmm.

Let me choose positions per orientation:
- Landscape (1920×1080): lots of room on the left column below the HUD and around; fusion at x26..(26+900?) Actually fusion landscape at x=26,y=354 with scale 1; FUSION_W=900 → spans 26..926, y 354..1054. Pods at width-PODS_W-26 = 1920-930-26=964, y354..1054. So landscape: left panel 26..926, right 964..1894. Between/around: top area y<354 free-ish (HUD at top). Bottom y>1054 thin.
  Hmm, landscape is also packed.

The background is mostly hidden by panels in both orientations. So decorations need to be in the visible background slivers: top area between HUD rows, sides.

This is getting complicated. Let me simplify: place decorations in the **top area** (the wall above the belt) and near the **floor strip** at the very bottom, at low depth so panels draw over them where they overlap.

Actually the background gradient/floor at the bottom (h-26) — a decoration there would be mostly behind pods. Hmm.

Alternative simpler approach: place decorations at the **top wall band**, which in portrait is between the HUD (ends ~302) and the belt (316). That's thin (302..316 → 14px). No.

Hmm. Portrait really is packed. 

Let me reconsider: In portrait, visible background regions:
- Above the belt: HUD occupies y 10..302. Belt 316..412. So 302..316 sliver.
- Actually no — the HUD doesn't span the full width. The money panel is 20..420 (y 10..114). Row2 buttons 20..1060 (y 162..302). Event pill area.
- So above the belt, background is visible in: the gap x 420..~458 (tiny) and generally behind the HUD buttons? No, buttons are opaque.

OK so in portrait there's essentially no visible wall. Decorations can't be seen.

Given that, maybe decorations should be drawn ON TOP of the background but at a depth above the panels? That would look odd (floating over the fusion chamber).

Alternatively, decorations could be placed in the bottom strip below the pods. Portrait pods at y 1170..1870 (h=700). Screen height 1920. So 1870..1920 → 50px strip at the bottom. Plus a little. Not much.

Hmm, this makes "decorations" hard to show meaningfully. 

Let me reconsider positions:
- Landscape: screen 1920×1080. Belt at y=250. HUD top ~10..214 (rows). Fusion 26..926 x, 354..1054 y. Pods 964..1894 x. So free regions: the band y ~270..354 across the middle (between belt and panels) — about 84px tall. And top y 214..250. And left/right edges x 0..26 and 1894..1920.
  So landscape has a horizontal band ~y 280..350 across the full width, mostly free (between belt bottom ~332 and panels top 354 — thin). Hmm belt occupies 236..332.

Ugh.

OK, pragmatic decision: Draw decorations as **room props anchored to the wall/floor at a depth just above the background (e.g., depth 2-8)**, positioned at screen corners/edges where they're likely visible, and accept that some overlap with panels. Since panels are opaque and drawn at depth 50, decorations at depth 8 will be hidden where panels cover them but visible elsewhere.

To maximize visibility, place decorations in spots:
- portrait: top-left corner behind/below money panel? No.
  
Hmm, honestly — let me place decorations at the **bottom floor strip** and the **top ceiling area**, and also add wall-mounted items. But given the density, maybe the cleanest is to place them along the very bottom (floor) where there's the hazard-striped floor at y=h-26, drawing floor props standing on the floor at depth 8 — they'd be behind pods (depth 50) partially.

Wait, actually — are pods drawn at the bottom in portrait, covering the floor? pods at y1170 h700 → 1170..1870, floor at 1894..1920. So a small strip 1870..1894 visible. Tiny.

OK. I think the realistic solution: **decorations are visible in landscape more than portrait**, and I should place them in the *outer margins* of the panels. In landscape, panels occupy x 26..926 and 964..1894, leaving x 0..26, 926..964, 1894..1920. Narrow.

Hmm, this is a real design constraint: the game fills the screen.

New idea: Make decorations partially **overlay** but with transparency and at a depth ABOVE the background and BELOW panels, AND position them in the visible band. OR: since the whole point is cosmetic pride, place decorations at a depth ABOVE everything (e.g., 400, below HUD 700) as subtle foreground props in the corners — like a shelf in the top-left corner of the room, a beacon hanging in the top-right, vats along the bottom edge, trophy in a corner. They'd overlay the UI panels a bit but in corners where UI is sparse.

Hmm, but HUD panels are in corners.

Let me look at this from a different angle: what did the spec ask? "Allow players to unlock: Creature display shelves, Laboratory equipment, Special lighting, Animated decorations, Rare creature trophies, Background themes." And "Players should feel proud of their factory."

Given the constraint, I'll implement decorations as **props placed in the room at depth 8** (behind panels) at positions that are visible in the relevant orientation, and ALSO make the theme change obvious (tint + overlay over the whole background — this is the most visible customization). The theme is the headline feature and clearly visible.

For decorations, I'll place them in the widest free areas:
- portrait: 
  - shelf: top-left wall, at (x=140, y=8) — but HUD money panel covers 20..420 at y10..114. Hmm.
  
Let me just find truly free portrait areas by listing occupied rects:
  - money panel: (20,10)-(420,114)
  - row1 buttons: (458,10)-(1060,150)
  - row2: (20,162)-(1060,302)
  - belt: (0,316)-(1080,412)
  - fusion: portrait fusionPos[0]=0 → let me check FusionPanel to get its actual width. Let me assume it's centered? fusionPos = [0,450,1]; x=0. If the panel origin is left, it spans 0..P_W. Let me check FusionPanel constructor signature.

I need to check. Let me read FusionPanel.ts briefly.

Actually from summary: "FUSION_W=900, FUSION_H=700 (portrait uses full P_W=1080)". So in portrait the fusion panel is 1080 wide, spanning full width at y 450 (probably centered or top-origin). Let me check.

Let me read FusionPanel constructor.

Let me see how the panel positions relative to y (origin). The container is placed at (x,y) = portrait (0, 450). Where is the chamber drawn vertically? Let me look further to find the chamber's y offset inside the container, and the panel background extent.

Actually, let me just find the panel background image creation to know the vertical extent.

Now wire GameScene. First the fields and background reference.

Now update create(): store bgImage, reset decorTweens, subscribe 'custom', apply theme+decor. And the Hud handlers.

Let me edit the create() section.

Now the Hud handlers and the customization wiring:

Now add the 'custom' subscription to the offs array.

Now add the `openLab` method and the theme/decor methods, plus rainbow update in `update()`.

Let me add `openLab` near `openWeekly`. And add `applyTheme`, `applyDecor`, `buildDecor` near the customization section (before events).

Also add rainbow handling in update().

Let me add openLab + research/customize API methods near the weekly hub section.

Let me insert after `weeklyClaimSpecimen()` block (before `// ====== events`).

Now add rainbow cycling in update(). Let me insert after `this.hud.update(...)`.

Also need to import LabModal from './modals'.

Let me add the rainbow handling.

Now: also extend `canAffordSomething` to include affordable research? That lights the wrench badge. Hmm, the wrench badge is the "upgrades" badge. Research is a separate button now with its own badge (labBadge). So leave canAffordSomething alone.

Also need to kill decorTweens on shutdown (scene restart). On shutdown, `this.belt.clear()` etc. The scene's tweens are killed on shutdown automatically by Phaser. Fine.

Now import LabModal.

Now add the GameApi methods in modals.ts and the LabModal class.

Let me add to GameApi interface:
```ts
  /** research lab + factory customization */
  buyResearch(id: string): boolean;
  equipTheme(id: string): boolean;
  toggleDecor(id: string): boolean;
```

Then implement LabModal.

Let me design LabModal:
- Modal w = portrait ? 1000 : 1480; h = portrait ? 1640 : 900. Same as Upgrades/Weekly.
- Tabs at w/2, 100: ['RESEARCH', 'CUSTOMIZE'], width 640.
- Header shows research point balance (RP).
- Tab 0 (Research): three branch sections (MUTATION / FACTORY / CREATURE) each with 4 project cards. In portrait, likely 1 column; landscape maybe 2-3 columns. Given the modal is 1480×900 landscape and 1000×1640 portrait, let me lay out:
  - landscape: 3 columns (one per branch), each 4 rows of cards. Column width ~ (1480-80-2*16)/3 ≈ 452. Card height ~ (900-160-80)/4 ≈ 165. Actually 4 cards of ~150 + gaps.
  - portrait: 1 column, 12 cards → too tall (1640-200 = 1440 / 12 = 120 each). Tight but doable: card height ~105 with gaps. Hmm, 12 cards × (105+10) = 1380. Fits in 1640-180=1460. OK.
  
  Hmm, but 12 cards in one column in portrait is a lot. Alternatively portrait uses branch tabs within... too complex.

  Let me reconsider: In portrait, use 1 column with compact cards showing name + cost + effect + status. Card height ~108. Text: name (size 26), effect (size 20), small. OK.

  Actually, maybe better: portrait 1 column but the card is compact; landscape 3 columns × 4 rows.

- Locked projects: dim, show requirement.
- Available: colored, show cost, BUY button.
- Done: checkmark, dim green.

For Customize tab:
- Theme grid: 6 themes. Cards showing a color swatch (tint/overlay preview), name, blurb, status (EQUIPPED / EQUIP / lock progress).
- Decoration grid: 4 decorations, each a toggle (EQUIPPED/EQUIP/LOCKED).

Layout: portrait 1 column (6 theme cards + 4 decor cards = 10 cards). Landscape 2 or 3 columns.

Hmm, 10 cards in portrait at ~120 each = 1200 + headers. Fits in 1640.

Let me simplify: theme cards in a grid of 2 columns in portrait (3 rows), each card ~440 wide; decor cards 2 columns (2 rows). Actually portrait modal width 1000, so 2 columns of ~460.

Let me do:
- Themes: grid cols = portrait ? 2 : 3; card w/h.
- Decorations: grid cols = portrait ? 2 : 4.

Let me now think about the cards' content and interaction.

Theme card: 
- A preview: a rounded rect filled with the theme overlay color blended over a dark bg, plus a small accent dot. Simple: rectangle of theme.color with alpha.
- name (title)
- blurb (small)
- status line + action button.

Given card width ~440 portrait, height ~150.

Decor card:
- icon-ish: use theme color circle.
- name + desc
- toggle button.

Let me write it. It's a fair amount of code. Let me model on WeeklyModal for the badge/refresh pattern.

Let me read the WeeklyModal to copy structure and the badge refresh approach.

Good, I understand the structure. Now let me write the LabModal. I'll append it at the end of modals.ts (or after WeeklyModal). Let me find the end of the file.

Let me check the file length and end.

Good. File ends at line 1696. Let me append LabModal before the SPECIMEN_LOCK_LABELS const or at the very end. I'll append at the end of the file (after rarityCss) — order doesn't matter.

Now, what imports do I need for LabModal?
- `THEMES`, `DECORATIONS`? Actually I'll use `api.state.themes()`, `api.state.decorations()`.
- `unlockProgress` from '../game/customize' for lock progress text.
- `RESEARCH_BRANCHES`, `ResearchBranch`, `projectsOf`, `ResearchProject` from '../game/research'.
- Also need `researchEffects`? For showing effect text I can use the project's own effect description. Does ResearchProject have a `desc`/`effect` field? Let me check research.ts project shape.

I'll continue with Sprint 3 by writing the `LabModal`. Let me gather the exact interfaces I need.

Now let me read the relevant parts of `state.ts` (lab/custom methods) and `modals.ts` (GameApi + WeeklyModal template + end).

Good, state.ts has all the methods. Now let me read the modals.ts GameApi + WeeklyModal + end of file. Let me grep for line numbers.

Let me read the WeeklyModal fully (1370-1692) and the end of the file (1692-1710). Also GameApi (89-122) is already given. And I need to see the imports at the top - already have them.

Let me read the WeeklyModal.

Now I understand the WeeklyModal structure well. Let me also check the `Modal` widget's constructor signature and helpers like `add_`, `content`, `text`, `own`, `fitScale`. And `Tabs` signature. Let me check widgets.ts relevant parts.

Also I need to check `state.ts` methods `themes()`, `decorations()`, `decorEquipped()`, `customCtx()`, and `unlockProgress` usage. Let me read state.ts lines 579-800.

Now let me look at the widgets.ts Modal and Tabs signature to ensure I use them properly. Let me read widgets.ts.

Now let me look at the DailyModal for how it does a grid layout (which will be useful for the customization grid), and check the theme.ts for colors (`C`, `hex`, `txt`, `TextOpts`). Let me look at the DailyModal briefly for the reward grid pattern, and check `C` colors.

Actually, I have enough. Let me check the `theme.ts` for the `C` color palette and `txt` signature just to make sure. Let me grep.

Now I have everything. Let me add the imports and `GameApi` methods, then write `LabModal`.

Now add the GameApi methods. The GameApi interface ends with `shareCreature(c: Creature): void;`. Let me add after weekly ones.

Now append the `LabModal` class at the end of the file.

Now let me run typecheck.

Typecheck passes. Let me update todos and check the verification harness setup.

Let me look at the existing weekly harness to model the research one.

Now let me write the research verification harness.

I left a stray line `out.branchProgress = +st.project ? 0 : 0;` which is meaningless/nonsense. Let me remove it. Also `out.m4Available` computed but unused — fine but let's keep it or remove. Let me clean.

Also `st.rxCache = null;` — rxCache is a private field in state.ts. At runtime accessible. But it's set automatically by buyResearch. Since I directly set `st.d.research = 1000`, the effect cache isn't stale (research effects depend on d.lab.done, not research points). Actually rxCache is null until first access; setting st.d.research doesn't affect it. But earlier in the session maybe rxCache was computed. Cleaner: since new page each device, rxCache is null. But to be safe I set it to null. Actually that's harmless. But `rxCache` is private — TS not involved (JS runtime). Fine. Actually let me just remove it to avoid confusion; buyResearch nulls it anyway. Hmm, but the first `researchEffect()` call before any buy would cache empty effects. BuyResearch nulls cache. So fine. Let me remove `st.rxCache = null;`.

Let me fix the evaluate block.

Now let me verify GameScene exposes what the harness uses.

Everything is wired. Let me start the dev server and run the harness.

A dev server is already running on port 5287. Let me run the research harness.

Research logic all passes. There's a HUD overlap in landscape (`lab<->boost`). Let me inspect the Hud layout.

Research logic passes. The landscape HUD has the Lab button colliding with the ad-boost button. Let me fix the Lab placement so the landscape top row stays identical to Sprint 2 and the Lab joins the second row.

Now `x` might be unused after the last `x -= rstep` (in the !portrait weekly block, x is still assigned and used? Let me check: after the lab block there's no x usage. The `if (!portrait) x -= rstep;` at line 123 is the last x assignment). TS `noUnusedLocals` doesn't complain about assigned-but-unused `let` variables that are read somewhere. `x` is read in `x - rb/2` etc. So it's fine.

Now typecheck and re-run harness. Let me run typecheck quickly then the harness.

All research checks pass. Now let me run the other harnesses to confirm no regressions.

`sc.hud` is undefined at the point where ff-landscape evaluates. Let me look at the ff-landscape harness to see how it navigates. Maybe it doesn't go Title→Game the same way, or it evaluates before Game scene ready.

Let me read ff-landscape.mjs around line 60-90.

The ff-landscape harness clicks the Title button then sleeps 1600ms and immediately evaluates `inject` which accesses `s.hud`. The error is `Cannot read properties of undefined (reading 'settingsBtn')` at line 76 evaluate → that means `s` (Game scene) exists but `s.hud` is undefined. Hmm, `const hud = s.hud;` then `hud.settingsBtn` → if hud undefined, error is "reading 'settingsBtn' of undefined". Yes.

Why is hud undefined? Because the Game scene isn't fully created yet after 1600ms? Previously it worked. Did my change break scene creation order? Possibly the GameScene create now has more work (applyTheme/applyDecor) and takes longer? Unlikely to exceed 1600ms.

Wait — maybe the click didn't enter the game because the Title button position changed? No, Title unchanged.

Hmm, actually maybe the issue: my Hud change or GameScene change threw an error during create, leaving hud undefined. But ff-research worked fine (it enters the game and uses sc.hud). ff-research waits up to 80*150ms for `isActive('Game')` then sleeps 900. ff-landscape just sleeps 1600 fixed.

But the error also shows "ERROR: The process with PID ... could not be terminated" — that's from a previous chrome? Hmm, that's about killing a process.

Actually wait — maybe this is a flaky timing issue. But it worked before my changes? Let me consider: it's possible that the Title→Game transition needs more time now. But more likely: maybe the click missed. Actually, could my change to Hud have introduced a runtime error that breaks GameScene create? If create() throws, hud stays undefined and the scene may not be active. But ff-research passed (it accessed sc.hud and lab button rects). So Hud creates fine.

Hmm, but ff-landscape uses a real mouse click on the Title button. ff-research calls the button's onClick directly. If the real click missed (e.g., canvas offset), the game wouldn't start → `isActive('Game')` false, but the harness doesn't check; it just injects → s.hud undefined.

Actually the harness computes box and click coords. That should be reliable. Unless the Title scene button moved. I didn't touch Title.

Wait, note the first error line: "ERROR: The process with PID 9580 (child process of PID 24216) could not be terminated." This is printed before the TypeError. This looks like a Chrome instance from a previous run couldn't be killed. Possibly there's resource contention.

Let me just re-run ff-landscape to see if it's flaky.

Actually, let me reconsider: The harness has DEVICES including land568x320, land800x360 etc. It failed at the first device? The output shows no "=== ... ===" lines at all, meaning it failed on the FIRST device (port320x568) at line 76. Hmm, but actually the error is thrown and crashes the whole script.

Wait, but there were no console lines printed before the error. So it failed on the first device. The first device is portrait 320x568. It clicked the Title button and after 1600ms hud was undefined.

Let me just re-run it; could be a transient (browser startup slow, title click before ready).

Actually, hold on: the harness does `await waitFor(() => window.__game.scene.isActive('Title'))` then sleep 600, then reads the Title button and clicks. Then sleep 1600 and inject. If the game scene takes longer than 1600ms to create (now heavier due to applyDecor building props, theme wash, etc.), hud would be undefined. My applyDecor builds a decor layer even when nothing is equipped? Let me check applyDecor — it may create textures/props. If it's slow... but 1600ms is a lot.

Hmm, but ff-research waits `isActive('Game')` properly. Let me check if maybe there's now an actual error thrown in create that prevents hud assignment. But ff-research worked... unless ff-research's flow differs. In ff-research, after clicking title it waits for isActive('Game') and then accesses sc.hud — worked. So create succeeds.

So it's a timing issue: 1600ms not enough in this run (cold start, swiftshader). Let me just re-run.

Let me re-run ff-landscape.

Let me probe the Title→Game transition timing directly.

The transition now takes ~3s, exceeding ff-landscape's fixed 1600ms sleep. Let me check what got heavier in `GameScene` create.

applyTheme and applyDecor are cheap when nothing is equipped. So the 3s is likely the Title→Game transition animation, not my code. Let me check: was ff-landscape passing before? The summary says the harnesses were listed as "to re-run", implying they passed earlier in the project. But maybe ff-landscape was also flaky.

Let me test the actual baseline speed by checking the Title scene's transition. Actually, the probe showed the click WORKED (Title active, then Game active at 3s). The 3s includes puppeteer's click dispatch + Phaser's Title "PLAY" handler which might do a scene transition with a delay.

Hmm, but ff-landscape waits `sleep(1600)` after the click. Before my change it worked. Let me check Title.ts to see if the PLAY handler has a delay (e.g., a 1s fade).

Let me grep Title.ts for the play handler.

The transition itself works but takes ~3s under swiftshader. Let me check whether it's a cold-start artifact or a real regression by measuring a warm reload.

Consistent ~2.3s transition under swiftshader — the fixed 1600ms sleep in ff-landscape is the fragility. Let me check the entry pattern across all harnesses.

I'll continue with the immediate next step: fixing the fragile entry sleep in `ff-landscape.mjs`.

Let me see the rest of the harness and then fix the entry wait.

Now I'll fix the entry wait and add the Lab button to the overlap checks (the Sprint 3 control).

Now fix the fragile entry sleep and add the new buttons to the overlap key list.

Now let me verify the dev server is running and run the fixed harness.

Server is up. Running the fixed landscape harness.

The entry fix works. Now there's a real finding: `weekly <-> boost` overlap on the smallest landscape (`land568x320`). Let me read the HUD layout.

Found a real overlap: `weekly <-> boost` on the smallest landscape. Let me check git to determine whether my Lab change or pre-existing Sprint 2 layout caused it.

Not a git repo, so I can't diff — but the overlap is between `weekly` and `boost` (both Sprint 2 controls), so my Lab-button relocation isn't implicated. It's a pre-existing landscape crowding issue on the smallest screen, now surfaced because I added `weekly`/`lab` to the overlap check.

Root cause: on landscape, `rb` grows to hit the 46 CSS-px tap target (156 logical at 0.296 scale), so the top ledge grows wider; on the tiniest landscape the `weekly` button's left edge (x≈912) reaches into the second-row `boost` button's right edge (x≈935). Fix: clamp the landscape `boost` x so its right edge stays clear of the top-row cluster.

Now typecheck and re-run the landscape harness.

All landscape checks pass. Re-running the Sprint 3 research harness to confirm the HUD change didn't regress it.

Sprint 3 harness passes. Now re-running the remaining harnesses. Let me list them first.

Let me run the Sprint 2 regression harnesses. Starting with two in parallel.

ff-weekly passes. ff-daily exited 1 — let me read the harness to see what the desktop section asserts.

The output was truncated. Let me re-run `ff-daily` capturing to a file so I can read the failure list.

ff-daily passes standalone (the earlier non-zero exit was a transient from running two Chrome instances in parallel). Now the collection and modals harnesses.

ff-collection passes. Waiting on ff-modals.

ff-modals reports 3 problems. Let me find them in the log.

Hmm, the grep didn't find the problem lines. The log file path — maybe $env:TEMP is not AppData\Local\Temp. Let me check. Actually the temp dir on Windows for this user is C:\Users\Admin\AppData\Local\Temp. But grep found only line 102. So the problem lines must use different wording. Let me read the ff-modals.mjs to understand what it prints on failure.

Let me search the log for the device blocks and any anomaly. Let me just read the whole log — but it might be long. Let me grep for "vs vp" lines that are NOT OK.

Actually the grep pattern included "!" which should match. Hmm, but it found only line 102. Maybe the log file wasn't fully written or the path is different. Let me check the file exists and read around it.

Let me grep for "OK" absence... Actually let me just read the log file.

Error: {"code":4000002,"message":"the task is not completed due to max step reached"}

---

**User**

Continue

**Assistant**

Let me find the 3 failing modal lines.

Let me read the full ff-modals log to see device context.

These 3 failures are in `DexModal` (secrets/stats tabs shrinking) and one `RevealModal` timing — none of which Sprint 3 touched. I ran ff-modals in parallel with ff-collection, which likely caused timing contention. Let me re-run it alone.

Confirmed — those were timing artifacts from parallel runs. Now running the remaining harnesses alone.

ff-verify passes. Now the production build (typecheck + vite build).

Build passes. Let me review the existing report and check the phase-3 audit harness before writing the Sprint 3 section.

Now let me look at the ff-phase3-audit.mjs harness to confirm it's not needed for Sprint 3 or that I should run it. Let me also re-check the spec sections for Sprint 3 to make sure I captured all requirements. Let me read ff-phase3-audit.mjs quickly.

Also, one thing: the report mentions "no Frozen mutation" and the spec's mentions. Fine.

Let me check ff-phase3-audit.mjs.

ff-research already captures screenshots. Let me confirm they exist and check their names.

Screenshots are captured. Let me read the ff-research harness to report its checks accurately.

Let me read the research and customize modules to describe them accurately in the report.

Now let me read customize.ts.

Let me verify the research effects are actually consumed by the economy/belt/mutation systems.

Effects are wired: Belt uses beltMult, shinyAdd, spawnMult; state uses prodMult (income, sell), discMult (discovery bonus). Let me check mutAdd usage (mutation chance). Let me grep for mutAdd.

Also clue usage.

mutAdd is used at state.ts:274 (rollMutation with rx().mutAdd). And clue — let me check where clue is used. grep for `.clue` returned only research.ts. Hmm, so `clue` effect is defined but maybe not consumed? Let me grep for "clue" across src.

Also the DexModal hints might use research clue. Let me grep "clue".

Let me check how the SECRETS tab shows hints, to see whether the `clue` research effect is consumed.

Let me read the secrets() method around lines 784-830 to understand what's shown, and see if there's a good spot to apply the `clue` effect (reveal the exact recipe / 3 parts).

Let me read lines 784-830.

The `clue` research effect (`c2 Recipe Archive` → "Secret-recipe hints") is aggregated but never consumed. Let me confirm and check how themes are resolved.

Confirmed: `clue` is dead (only aggregated, never consumed). Also `researchThemes` is exported but seems unused (state.themes() returns THEMES presumably). Let me check state.themes() definition around line 745-770.

Now let me decide: wire the `clue` effect into the SECRETS tab. This makes project c2's stated effect real. Let me look at the SECRETS card rendering again and implement.

The card hint line at line 811-812:
```ts
const hint = packOpen ? s.hint : `Needs ${PACKS[Math.max(...parts.map((p) => p.pack))].name}`;
card.add(txt(scene, cw / 2, ch - 34, found ? `${money(...)}/s` : hint, { size: found ? 22 : 16, color: found ? '#ffd84a' : '#c9c2ea', wrap: cw - 20, strokeW: 4 }));
```

I'll add: if `!found && packOpen && clueOn`, show the recipe. The recipe = the three part names. But the card is small (cw 296/226, ch 340/330), and the hint line is one text at y=ch-34. I could show the recipe in place of the hint, e.g.:

`clue` string: `${headName} · ${bodyName} · ${legsName}`. But part names might be long ("Gloop Head"?). Let me check PARTS names format. Actually the parts have `.name`. Might be long. With wrap cw-20 and size 16, it should fit in 1-2 lines but the y is fixed near the bottom (ch-34), so a wrapped line might overflow the card bottom.

Hmm. Alternative: when clue is on, show a short "RECIPE" prefix plus part slot short names. Actually the hint text already occupies that space. Displacing the hint with the recipe is the natural "hint upgrade".

Let me check the part name field. Let me look at data.ts PARTS sample.

Actually, let me reconsider: maybe a cleaner place to apply `clue` is the CollectionDetailModal or the secret detail. But the SECRETS grid is the primary place players learn recipes.

Let me keep it simple and robust: when `clueOn && packOpen && !found`, replace the flavour hint with the actual recipe using the part names, at a slightly smaller size, and move it up a touch so wrapping fits. Actually the text is anchored at ch-34 (center). With wrap, it grows upward/downward from center. The card bottom is ch. A 2-line text at size 16 centered at ch-34 would span roughly ±24 → ch-58..ch-10. Fine, within card.

Hmm, but the creature view is at `new CreatureView(..., ch - 110, ...)` with scale ~0.36, so it occupies up to maybe ch-150..ch-40 region. The hint at ch-34 might already be tight. Let me not overthink; the existing hint already uses that spot.

Let me check the part `name` values to gauge length.

The secret hints are already very descriptive (e.g., "Goo on top, goo in the middle, goo below."). So the "Secret-recipe hints" from c2 could reveal the exact 3 part names. The part names — let me check a couple of part names' length. Let me look at PARTS entries.

Actually, given the hints are already descriptive, the c2 effect "Secret-recipe hints" is best interpreted as: reveal the exact 3 part names (the actual recipe). This is a genuine useful upgrade.

Let me look at a part name to gauge. Let me read data.ts PARTS around line 140+.

Let me find a PartDef sample with name. Let me read the parts section. Let me grep for "slot: 'head'" to find a part entry.

Hmm, the parts might be generated. Let me look at the PartDef interface and how PARTS is built. Let me read data.ts lines 40-120.

I'll wire the `clue` research effect (project `c2 Recipe Archive`) into the FREAKDEX SECRETS tab so its stated "Secret-recipe hints" effect actually works.

Now update the hint/line rendering. Let me edit lines 811-812 (now shifted by +3 → 814-815). Let me use the old_string that's unique.

The current code:
```ts
      const hint = packOpen ? s.hint : `Needs ${PACKS[Math.max(...parts.map((p) => p.pack))].name}`;
      card.add(txt(scene, cw / 2, ch - 34, found ? `${money(baseIncome({ ...c, uid: '' }) * incomeMultiplier(st.u))}/s` : hint, { size: found ? 22 : 16, color: found ? '#ffd84a' : '#c9c2ea', wrap: cw - 20, strokeW: 4 }));
```

I want:
```ts
      const need = `Needs ${PACKS[Math.max(...parts.map((p) => p.pack))].name}`;
      const recipe = ['head', 'body', 'legs'].map((sl) => parts.find((p) => p.slot === sl)!.name).join('  +  ');
      const hint = !packOpen ? need : clueOn ? `Recipe:  ${recipe}` : s.hint;
      card.add(txt(scene, cw / 2, ch - 34, found ? `${money(baseIncome({ ...c, uid: '' }) * incomeMultiplier(st.u))}/s` : hint, { size: found ? 22 : 16, color: found ? '#ffd84a' : packOpen && clueOn ? '#4f9dff' : '#c9c2ea', wrap: cw - 20, strokeW: 4 }));
```

Wait, `parts.find((p) => p.slot === sl)` — `p.slot` type is Slot which includes 'head'|'body'|'legs'. `sl` is a string from the array. TypeScript may complain about indexing. Let me type the array as Slot[].

Actually `SLOTS` is imported in GameScene but here in modals.ts? Let me check. The import at top includes SLOTS? Line 14 showed `SECRETS` imported. Let me just inline with explicit typing: `(['head','body','legs'] as const)`.

Let me write:
```ts
      const recipe = (['head', 'body', 'legs'] as const).map((sl) => parts.find((p) => p.slot === sl)!.name).join('  +  ');
```
That is typed fine since `sl` is 'head'|'body'|'legs'.

Let me apply.

Now typecheck, then extend the research harness to verify the clue effect.

Now add the clue assertion and a FREAKDEX SECRETS UI check to the harness.

Now run ff-research.mjs.

Wait — one concern: `sc.state.d.packs = 5` — does GameScene's DexModal read `st.d.packs` for `packOpen = parts.every((p) => p.pack < st.d.packs)`. With packs=5, all parts (pack 0..4) have p.pack < 5 → true. Good.

Also — `m.tabs.select(1)` + `m.show(1)`: DexModal.show(1) rebuilds page = secrets. Good.

Another concern: the modal close via `o.dim && o.win && o.content`. DexModal should have those (dim, win, content). Should work.

Let me run.

Also, I should double check whether `researchEffect()` includes `.clue` in its return type — yes, ResearchEffects.clue: boolean.

Run it.

The LabModal was still open, so `openDex()` was a no-op (the modal manager blocks a second modal). Let me close the lab modal after walking its tabs.

Clue effect now works (12 recipe rows). Let me re-run the build and the modal-fit harness to confirm the DexModal change is safe.

All verifications green. Now I'll write the Sprint 3 section into the report.

Sprint 3 is complete and documented. Let me proceed to Sprint 4. First I need the exact spec requirements — let me locate the spec file.

Let me read the spec file. First grep for Sprint 4 / relevant keywords.

Let me grep for "Sprint 4" and "PHASE 13" and "share" and "discovery".

Let me just read the file — but it may be long. Let me grep for section headers.

Let me read the relevant sections: PHASE 7 (Rare discovery celebrations & sharing, lines 458-517), PHASE 9 (CrazyGames first-impression, 583-597), Sprint 4 (822-828), and parts of PHASE 1 (collection milestone presentation). Let me read lines 458-600 and 797-870.

Let me read 458-600.

I'll continue with Sprint 4 — Discovery and growth. Let me first read the relevant spec sections and inventory the current reveal/share code.

Let me inventory the current reveal and share code.

Let me read the RevealModal class in detail (lines 136-280), and the CollectionDetailModal (876-960). Let me also read the GameScene reveal path and the Fx system.

Let me continue reading the RevealModal (lines 300-380) and then CollectionDetailModal. Also I want to see the GameScene reveal path and the Fx system, and how the reveal is triggered.

Let me read more of modals.ts and also look at the Game scene reveal path.

Now let me look at the GameScene reveal path and the Fx system.

Let me read GameScene.ts around 240-270 and 530-580 and 850-880 to understand the reveal path and share. Also let me understand the collection milestone claim, which is in Sprint 4 ("collection milestone presentation").

Let me read GameScene relevant sections.

Now let me understand the FuseResult type and the state's fuse function, and collection milestone handling. Let me look at `state.ts` for the FuseResult and the collection milestone stuff. And the `Audio.reveal` function.

Let me also read the collection.ts to understand milestones, and the CollectionModal (`modals.ts` around 700-800 which shows the milestone presentation).

Let me focus. Sprint 4 = Discovery and growth:
1. Rare-discovery celebrations (7.1, 7.2): distinct reveal experiences by rarity tier.
2. Improved shareable creature cards (7.3).
3. Collection milestone presentation.
4. CrazyGames first-impression (9).

Let me read:
- state.ts FuseResult + fuse
- Audio.reveal
- collection.ts (milestones)
- modals.ts CollectionModal (700-876) to see milestone presentation

Let me read these.

Now let me look at the collection milestone presentation in modals.ts (the CollectionModal, around 640-876) - specifically how pending milestones are surfaced. And the Audio system for reveal.

Let me read modals.ts around 640-790 (the CollectionModal + milestone banner) and Audio.ts.

Actually, let me first understand the scope better. Sprint 4 has 4 areas:
1. **Rare-discovery celebrations (PHASE 7.1/7.2)** — distinct reveal experiences per rarity. Currently there's ONE RevealModal for all rarities. Need rarity-tiered celebration.
2. **Improved shareable cards (PHASE 7.3)** — improve the card generator.
3. **Collection milestone presentation** — how milestones are surfaced.
4. **CrazyGames first-impression (PHASE 9)** — onboarding first 30s, thumbnail, SDK audit.

Let me read the remaining relevant code. Let me check Audio.reveal and the CollectionModal milestone UI.

Now let me check the Audio system for reveal sounds and see if there's a mutation/discover/fanfare. Let me look at Audio.ts.

Also I need to understand what "collection milestone presentation" means — the report says the milestone is presented in the collection header with a CLAIM strip. So maybe that's fine. But "collection milestone presentation" in Sprint 4 likely means an in-game celebration when you reach a milestone (banner/confetti) rather than only in the FREAKDEX. Let me check how `claimCollectionMilestone` works and whether there's a banner.

Let me read state.ts around claimCollectionMilestone and pendingCollectionMilestones, and the Audio class.

Now let me look at the state.ts collection milestone methods (lines 515-560).

Now let me read the FuseResult interface (lines 76-100).

Now I have a good understanding. Let me plan Sprint 4 concretely.

Current reveal: a single `RevealModal` used for every fusion, with an `api.fxTop.burst` + confetti based on rarity. It already differentiates on rarity/mutation somewhat (rays, glow, confetti). But the spec asks for **distinct reveal experiences** for Common/Uncommon/Rare/Golden/Rainbow/Frozen/other. The current reveal:
- Same rays, same glow, same creature tween.
- Confetti only for Legendary+ or mutation or new secret.
- No sound differences beyond `Audio.reveal(rarity)`.

Sprint 4 deliverables (per summary):
1. **Rare-discovery celebrations** (PHASE 7.1/7.2): distinct rarity-appropriate reveal experiences.
2. **Improved shareable creature cards** (PHASE 7.3).
3. **Collection milestone presentation**.
4. **CrazyGames first-impression** (PHASE 9).

Let me be pragmatic and focused. The biggest visible wins:

**A. Rarity-tiered reveal celebration** in `RevealModal`:
- Define a "celebration tier" from rarity + mutation.
- Common/Uncommon/Rare: modest reveal (current, shorter).
- Epic/Legendary: bigger burst, ring, shimmer, confetti.
- Mythic/Secret: rainbow animation, more confetti, screen flash, screen shake.
- Mutations (golden/crystal/shadow/toxic/rainbow) get their own accent + effect: e.g., rainbow mutation → rainbow hue rotation on the name; golden → gold sparkle burst.

**B. Improved share card** in `share.ts`:
- Already high-res 1080×1350, branding, typography, creature, name, rarity, mutation. Improve: add collection milestone/secret banner, better layout, a subtle pattern, tagline. Add optional "NEW!" / "SECRET" ribbons. Add a footer with the collection progress maybe. Actually the spec says "Optional discovery milestone". Let me keep it clean but improve typography and add a rarity ribbon + mutation badge.

Actually the existing card is already quite good (meets most requirements). Let me improve it: add a diagonal rarity ribbon in the corner, a rounded name plate, and a "NEW DISCOVERY" corner tag when it's new. Add share text improvements.

**C. Collection milestone presentation**: When the player reaches a collection milestone, celebrate it. Currently `claimCollectionMilestone` just banks it and the collection modal shows a CLAIM strip. The spec (PHASE 1.3) wants milestones. Sprint 4 says "collection milestone presentation". Maybe add a banner/celebration when a milestone becomes unclaimed. Let me check if there's already a banner pattern. There's `this.banner(...)`. Let me look at how banners work and whether collection milestones trigger a banner.

Actually, there's `this.hud.dexBadge.setVisible(this.state.pendingCollectionMilestones().length > 0 || ...)`. So the FREAKDEX button shows a badge when milestones are pending. That's the discovery cue. For "presentation", I could add an in-game banner when a new collection milestone becomes reachable.

Let me keep scope reasonable. Let me focus on:
1. Rarity-tiered reveal (the headline Sprint 4 feature).
2. Improved share card.
3. Milestone celebration banner + a dedicated presentation in the FREAKDEX.
4. CrazyGames first-impression: audit + a real improvement to the first 30 seconds.

Let me first check the PHASE 9 spec more (first 30s) and the Tutorial to understand onboarding. Let me read the rest of PHASE 9 and the Tutorial.

Let me read spec lines 659-720 (rest of PHASE 9 + start of PHASE 10).

Actually, let me read a bit more of the spec to capture PHASE 9.3-9.x and then PHASE 10-14 for the report format. But the report format was already known. Let me read PHASE 9 remainder and PHASE 13 Sprint 4 detail (line 822).

Let me read spec lines 659-740 and 810-870.

Now I have the full picture of Sprint 4. Let me look at the Tutorial to understand onboarding for PHASE 9 (first 30 seconds). And the Title scene for the first impression.

Let me read Tutorial.ts and Title.ts.

Now let me look at the Title scene to understand the first impression / loading. And check the Boot scene for loading.

Let me read Title.ts and check for a loading indicator. Also check index.html.

Now I have a solid understanding. Let me check BootScene quickly for the loading state, and the platform.ts for `Platform.loadingStop/gameplayStart` etc.

Let me read BootScene and platform.ts.

Now let me check index.html / dom.ts for the loader (first-impression, loading lifecycle).

Let me look at systems/dom.ts and index.html.

Now I have a complete picture. Let me check the `main.ts` for the loading progress and the `Platform.loadingStart`.

Let me read main.ts and the session.ts.

Let me read the collection modal header, the HUD, and the daily-open gating.

Let me read `maybeOpenDaily` (755-800), the banner methods (1075-1140), and the `shareCreature` (862-870) and `openDex`/`claimCollectionMilestone` handling. Let me read GameScene 750-800 and 860-880 and 1075-1140.

OK. Now let me read Hud.ts to understand the buttons layout and how to add gating. Let me read Hud.ts.

Now I have full context. Let me decide the scope carefully and set a plan.

Given the complexity and risk, I'll implement Sprint 4 in a focused, high-quality way:

### Task 1: Rarity-tiered discovery celebrations (PHASE 7.1/7.2)
In `RevealModal`, compute a "celebration tier" from rarity + mutation and vary:
- burst particle count/colors
- confetti (only mid+ tiers)
- camera shake (high tiers)
- screen flash (top tiers)
- extra ring
- the rays/glow intensity

Also vary sound: `Audio.reveal(rarity)` already scales; add `Audio.shimmer` for top tiers and mutation sounds (already in openReveal).

Add a compact label like tier ribbon.

### Task 2: Improved share card (PHASE 7.3)
Improve `renderCreatureCard`:
- Rarity ribbon (diagonal top-right corner) with rarity name.
- Name plate (rounded rect) behind the creature name.
- Bottom line with optional collection progress.
- Optional "NEW!" ribbon / "SECRET" treatment.
- Add `ShareMeta` optional param: `{ isNew?: boolean; secretName?: string; collectionPct?: number }`.

Update `GameApi.shareCreature` signature to accept optional meta; pass from RevealModal (`res.isNew`, collection pct) and CollectionDetailModal.

Actually, to minimize interface churn and risk, I'll change `shareCreature(c: Creature, meta?: ShareMeta)`. Call sites: modals.ts RevealModal (pass meta), CollectionDetailModal (pass meta), and GameScene impl. And PodModal maybe doesn't have a share button (only PodModal? there's no share in PodModal). Fine.

### Task 3: Collection milestone presentation
- Add an in-game celebration when a **new** collection milestone becomes claimable. Implement a high-water mark in GameScene: track `claimedOrSeen` count; on fusion, if `pendingCollectionMilestones().length` grows, show a distinctive banner "FREAKDEX MILESTONE READY!" + confetti.
- Improve the CollectionModal milestone strip presentation: currently shows one pending milestone with a claim button and progress bar. Maybe show a badge row of earned badges. Let me add a compact "badges earned" display and the milestone reward amount. Hmm — keep it modest.

Actually, re-reading Sprint 4 item 3: "Collection milestone presentation." Combined with 7.2 "Provide collection progress." So the reveal screen should show collection progress. I'll add "Freakdex: X/72 (Y%)" to the RevealModal, and when a milestone is reached, show it clearly.

So in RevealModal, after the fusion: if a new milestone became claimable, show a line "★ FREAKDEX MILESTONE: <label>!" plus extra confetti. I can compute this in GameScene.fuse and pass it in FuseResult or as a param.

Let me add to the reveal: pass `collectionPct` and `milestone` (newly reached label) via a small extension. Actually the RevealModal constructor takes `res: FuseResult`. I could add optional fields to FuseResult? That changes state.ts. Simpler: compute in RevealModal from `api.state`. The RevealModal has `api.state`, so it can read `collectionCount`, `collectionPct`, and `pendingCollectionMilestones()`. 

For "newly reached milestone": before the fuse, the pending list had N items; after, N+1. The modal can't know the "before". Hmm. I can track in GameScene: before fuse, record pending ids; after fuse, diff. Then pass via a field. But the RevealModal is constructed from `openReveal(res)`.

Alternative: Just show all currently-claimable milestones in the reveal modal (as "★ Milestone rewards ready!"). And separately, in GameScene, add a banner when new ones appear. That's cleaner and avoids threading state.

Let me implement:
- In `RevealModal`: add a line under the discovery bonus showing `Freakdex: found/72 (pct%)`. And if `api.state.pendingCollectionMilestones().length > 0`, show a highlighted line `★ N FREAKDEX MILESTONE REWARD(S) READY!` in gold. And add confetti if a milestone is ready.
- In `GameScene.update` badge section (or a dedicated check), add a one-shot banner when pending count increases.

Actually simpler for the banner: in `GameScene`, maintain `private dexMilestoneSeen = -1`. In the badge tick (every 0.5s), compute `pending = this.state.pendingCollectionMilestones().length`. If `dexMilestoneSeen >= 0 && pending > dexMilestoneSeen`, show a special celebration (banner + confetti + Audio.fanfare). Set `dexMilestoneSeen = pending`. Initialize on create.

Hmm, but `pending` count can also decrease when claimed. That's fine.

This gives a nice "collection milestone presentation" both in the reveal and in-game.

### Task 4: CrazyGames first-impression (PHASE 9)
- **9.1**: Progressive HUD gating. Hide the advanced hub buttons (daily, weekly, lab) and boost until the player has made some progress. Reveal them with a pop when the tutorial completes (or after first few freaks). 
  - Risk: harnesses. Let me make the buttons exist (geometry-wise) but start hidden via `setVisible(false)` + `setEnabled?`. Wait, `Button` may have setVisible. Let me check widgets Button API (setEnabled, setVisible). It's a Container presumably, so setVisible works and setEnabled exists (used in modals). Also badge visibility is set in update(); I'd need to also hide badges when button hidden.
  - Then add `Hud.revealAdvanced()` that pops them in, and call it when tutorial reaches TUT_DONE (via `tutorial.onAdvance` or the `onAdvance` hook). Also call it on `create` if tutorial already done.
  - Harnesses: they force `tutorial=5` then measure. But visibility doesn't affect measurement. However, some harnesses might click these buttons. Let me verify by grepping the harnesses for clicks on daily/weekly/lab/boost.

Let me grep the preview folder.

Actually, I realize progressive gating adds real risk and complexity, and the spec's 9.1 is somewhat already satisfied (the tutorial gates the tutorial; daily hub only opens when ready). Let me look for what genuinely improves first impression without breaking things.

Hmm, but the spec explicitly says "Do not show too many systems immediately." A new player sees SETTINGS, DEX, SHOP, DAILY, WEEKLY(+), LAB, and possibly a BOOST button — 6-7 controls — before doing anything. That's genuinely a lot. Progressive disclosure is the correct fix and clearly requested.

Let me implement it but make it robust:
- Add a `Hud.setProgressive(stage: 'basic' | 'all')` method. Actually simpler: `Hud.showAdvanced()` pops the gated buttons in; constructor calls gating based on `state.d.tutorial >= TUT_DONE`.
- Gated buttons: dailyBtn, weeklyBtn, labBtn, and boostBtn. Keep settings/dex/upgrades always visible (core).
- To keep the harness (which measures geometry) working: geometry is unaffected by visibility. But if a harness *clicks* the lab/daily button, it'd fail on a fresh save. Let me check the harnesses.

Let me grep the preview dir for `.click(` and button names.

Let me run the grep.

Also, the boost button: gating it means `hud.boostBtn` exists (created when adsAvailable) but hidden. The landscape harness measures boostBtn geometry (fine). 

But wait, there's an important subtlety: the ff-research harness clicks the lab button? Let me check `preview/ff-research.mjs` — from the summary, it calls `sc.buyResearch('c1')` etc. directly, and measures `h.labBtn` geometry. Let me confirm it doesn't click.

Let me grep.

Also, I must double check that hiding with `setVisible(false)` still lets the harness find `hud.labBtn` (yes, it's a property).

Let me grep the harnesses to be safe.

Key finding: `ff-verify.mjs` uses `sc.hud.dailyBtn` and `sc.hud.boostBtn`. Let me check what it does with them (lines 60-90).

Let me read ff-verify.mjs around 55-100.

ff-verify only measures geometry (width/height/cssW/cssH), no clicking. So progressive gating (visibility) is safe for it.

Now, are there other risks? `ff-modals` opens modals via `sc.openDex()` etc. (direct calls), not HUD clicks. Let me verify ff-daily/ff-weekly/ff-collection open modals via direct scene calls. From ff-daily line 130 it finds a CLAIM DAY button inside the modal. Line 42-43 starts the game. Line 62 skip.onClick. So they navigate via direct calls presumably. Let me check how ff-daily opens the daily modal.

Actually, since these harnesses were authored for the prior sprints and pass, and they mostly call scene methods directly, I think progressive gating is safe. But there's a subtle risk: if a harness measures the daily button and expects it enabled... no, just geometry.

Wait, there's another consideration: the boost button. If I hide it for new players, `ff-verify` measures `sc.hud.boostBtn` — geometry present. OK.

But actually — hmm, progressive gating of the **boost** button: the boost button only appears when `adsAvailable`. Hiding it for new players is fine, but it's an ad/revenue feature; hiding it early is fine (it appears after tutorial).

Let me reconsider whether progressive gating is worth the risk. The spec explicitly asks for it ("Do not show too many systems immediately. Introduce daily rewards, contracts, collection and research at appropriate progression points."). I'll do it, but I'll make it robust and test.

Design:
- `Hud` gains a method `applyGating()` that sets visibility of gated controls (dailyBtn+badge, weeklyBtn+weeklyBadge, labBtn+labBadge, boostBtn) based on `this.gs.d.tutorial >= TUT_DONE` OR progress (e.g., `created >= 3`).
- Hmm, tutorial is the right gate: during the guided first session, hide the hubs; after the tour, pop them in.
- But the badges are set visible in `update()` every frame: `this.dailyBadge.setVisible(this.handlers.dailyReady())`. If the button is hidden but the badge shows, that's odd. So `update()` must also consider gating. I'll store `private advancedShown = false` and in update, gate badges on `advancedShown && ready()`.
- Add `revealAdvanced()` that sets `advancedShown = true` and tweens the buttons in (scale pop), plus shows badges.
- Constructor: `this.advancedShown = state.d.tutorial >= TUT_DONE;` and `applyGating()` sets initial visibility (no tween).
- GameScene: wire `tutorial.onAdvance = (step) => { if (step >= TUT_DONE) this.hud.revealAdvanced(); }`. Let me check where `onAdvance` is set currently.

Let me grep for `onAdvance` in GameScene.

Also need to handle the case where the game is created (create()) with tutorial already done → advancedShown true from the start → buttons visible. Good for returning players and for harnesses that set tutorial=5 BEFORE... no, harnesses set tutorial=5 AFTER create. So for a fresh save, the harness's Game scene would have advancedShown=false (since tutorial was 0 at create). Then ff-verify/ff-research/ff-landscape measure geometry — fine (hidden but present). ff-landscape clicks the daily button? Let me check ff-landscape entry: it clicks the PLAY button via mouse. Then measures. It also has `btn` map including daily... but does it click them? Line 78 `await page.mouse.click(...)` clicks the PLAY/title button (btn = play button). Let me verify by reading ff-landscape 60-90.

Let me read ff-landscape.mjs fully (it's short).

Also `ff-device.mjs` line 57 clicks a button via mouse — which button? Let me check.

Let me read ff-landscape.mjs and ff-device.mjs relevant parts.

ff-landscape clicks the Title PLAY button, then measures HUD geometry. No HUD button clicks. Good — progressive gating (visibility) won't break it. Note it clears localStorage? No — it doesn't clear localStorage! It goes to the page, waits for Title. Wait, but the current page load will use whatever save exists. Since these harnesses don't clear localStorage, the previous run may have left `tutorial=5`. Hmm. Actually ff-landscape doesn't clear. But other harnesses do clear. In a fresh browser context (puppeteer new page with same browser → but different pages share... actually each `browser.newPage()` gets a fresh context? No. `browser.newPage()` creates a new page in the default browser context, sharing localStorage per origin. Hmm, actually in puppeteer, `browser.newPage()` creates a new BrowserContext implicitly? Let me recall: `browser.newPage()` creates a new page in a new anonymous browser context? No — `browser.newPage()` creates a page in the default context. Actually, Puppeteer's `browser.newPage()` creates a new Page in a new BrowserContext (it's equivalent to `browser.createIncognitoBrowserContext().newPage()`)? Let me recall precisely.

From Puppeteer docs: `browser.newPage()` — "Creates a new page in a new browser context. Closing this page will close the context as well." Hmm, I think older versions created it in the default context. In recent versions, `browser.newPage()` creates a new incognito context. Actually yes — modern Puppeteer: "browser.newPage(): Creates a page in a new browser context." So each device page has isolated storage. Good — so localStorage starts empty each device.

But wait, ff-landscape doesn't clear localStorage and doesn't set tutorial=5. So a fresh player → tutorial=0 at Game create → advanced controls hidden. Geometry still measured. Good.

But there's a catch: ff-landscape may run against the dev server where a prior *manual* play left a save... no, storage is per browser context, fresh.

OK. Now, one more risk: the `ff-research` harness sets `sc.state.d.tutorial = 5` AFTER Game create. Then it measures `h.labBtn`. If hidden, geometry is still there. It also walks lab tabs via `sc.openLab?` Let me check how ff-research opens the lab. From the summary: it opens `['mutation','factory','creature','customize']` tabs. It probably calls `sc.openLab()` or finds the LabModal. Let me check ff-research lines 44-180.

Actually the summary shows the harness sets tutorial=5 and calls `sc.tutorial.show()`, then measures HUD, then opens the lab. If it opens the lab via a direct scene method, fine. Let me read ff-research.mjs fully to be sure.

Let me read it.

Good. ff-research opens the lab via `sc.openLab()` directly. So progressive gating is fine.

Now, a concern: the harness sets `sc.state.d.tutorial = 5` but the HUD's `advancedShown` was set at create to false. Since they only measure geometry, fine. But to be safe and correct, I could have `Hud` recompute gating each `update()` from `this.gs.d.tutorial >= TUT_DONE || this.advancedShown`. That way, once `d.tutorial = 5` is set, the next update reveals the buttons automatically. That's actually cleaner: `update()` sets visibility based on `tutorial >= TUT_DONE`. But then the "pop in" animation would trigger once. Let me implement:

```
private advancedShown = false;
private gates() {
  const want = this.gs.d.tutorial >= TUT_DONE;
  if (want === this.advancedShown) return;
  this.advancedShown = want;
  ... set visibility / tween
}
```
Call `this.gates()` in `update()`. Initial: advancedShown should reflect the constructor state so no tween on first frame for returning players. Set in constructor: `this.advancedShown = this.gs.d.tutorial >= TUT_DONE;` then `applyVisibility(instant=true)`.

Actually simpler: keep a private `applyAdvanced(instant)`. In constructor set initial visibility without tween. In update, if `gs.d.tutorial >= TUT_DONE` and `!advancedShown`, reveal with tween.

But the harness sets tutorial=5 → next update triggers the reveal tween. That's fine and even better (they'd see it). But there could be a visual pop mid-measurement — irrelevant.

Hmm, but what if the spec intent is to introduce hubs at *progression* points (not just tutorial end)? E.g., daily at first return, weekly later, research later. That's more nuanced. But implementing a staged rollout risks a returning player never seeing them. I'll gate the three hub buttons (daily/weekly/lab) + boost behind tutorial completion, which is a reasonable, safe interpretation: the guided first session teaches the core loop; then the extra systems appear together with a "NEW" flourish.

Actually, maybe a bit more nuance is nice: reveal at tutorial end, but that means all at once. The spec says "Introduce daily rewards, contracts, collection and research at appropriate progression points." Collection (FREAKDEX) and Shop are core though. Hmm. The FREAKDEX and Shop are arguably core to the loop (place freaks, upgrade). Daily/weekly/lab are "meta" systems.

I'll gate: daily, weekly, lab, boost. Keep settings/dex/shop always. That's defensible and matches "do not show too many systems immediately."

Wait, but is there a concern that the tutorial's step 4 says "cash rolls in by itself. Keep fusing, fill your pods and buy UPGRADES" — and the reveal for the daily hub. Fine.

Also: `maybeOpenDaily` opens the daily modal on a genuinely new day. For a brand-new player, `newDay` — let me check: `dailyRollover()`? On first boot, `newDay` might be false. Let me check `resyncClock`/`dailyRollover`. Actually the offline modal is gated by `tutorial >= TUT_DONE`. The daily auto-open is gated by `dailyReady()`. I should also gate the daily auto-open by tutorial completion so a new player isn't hit with the daily modal mid-tutorial. Let me add `this.tutorial.step >= TUT_DONE` to `maybeOpenDaily`.

Hmm, but the `onReturn` also calls maybeOpenDaily. Fine to gate.

OK, now let me also think about **9.2 thumbnail** — I can't change the CrazyGames listing. The spec says propose a stronger alternative and prepare concepts if necessary; don't claim to have changed the listing. So the report should include a proposal. I could generate a thumbnail concept image and save it under the workspace. That's a deliverable. But instructions say final deliverables go under workspace root `c:\Users\Admin\Desktop\freakfactory`. I can create a concept image using the game's own art? That's complex. Alternatively, describe the concept in the report and optionally produce a mock via the text_to_image API... but that's for web pages. Hmm. I'll describe the proposal in the report; maybe skip generating an image to avoid over-engineering. Actually 9.2 says "Prepare updated screenshot and thumbnail concepts if necessary." Screenshots already captured by harnesses. I'll include a concrete proposal in the report.

**9.3 Platform integration audit**: verify SDK events. Let me check what's implemented:
- `Platform.loadingStart()` in main.ts before boot; `loadingStop()` in Title create. ✓
- `gameplayStart()` in GameScene create; `gameplayStop()`? Let me grep. There's `gameplayStart` used in rewarded finish, and `gameplayStop` in ad. Is `gameplayStop` called when pausing/hidden? Let me grep.

Let me grep for gameplayStop usage.

Also check happy-time (`happytime`) used on new secret. ✓

Let me grep.

Then I'll implement and test. Let me now write the todo list and start implementing.

Let me also check `ui/widgets.ts` for Button to confirm setVisible etc. Buttons extend Container so setVisible works. Let me check `setEnabled` and whether Button has `setVisible` that also disables input. Let me quickly read widgets.ts Button portion.

Let me batch: grep gameplayStop, read widgets.ts Button, and check `openLab` in GameScene.

`gameplayStop` is called when opening settings. But when the tab is hidden (`onHide`), does it call gameplayStop? Let me check around line 220-235 (visibility handler). Only `onReturn` calls gameplayStart? Let me check line 456.

Line 456: `Platform.gameplayStart();` — what's that? And the visibility handling. Let me read GameScene 180-232 and 440-470.

Actually, the summary and spec say the SDK integration was audited. `gameplayStart`/`gameplayStop` are used. But best practice: call `gameplayStop` when the page is hidden/minimized, and `gameplayStart` on return. Let me check the onHide handler.

Let me read GameScene lines 175-232 and 440-470, and 720-760, and 940-960 (openLab).

I have full context now. Let me set up a task list and start implementing Sprint 4.

Now implementing the rarity-tiered reveal celebration in [modals.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/scenes/modals.ts).

Now update the RevealModal. Let me modify:
1. `const col = ...` → add `accent`.
2. rays/glow use accent.
3. rainbow tween condition.
4. the combined discovery-bonus line with collection progress.
5. the celebration block with tiers + mutation extras.

Let me re-read the current lines 161-350 to edit precisely. I have them roughly. Let me view the current state around 162-230 and 320-350.

Let me just make targeted edits.

Edit A: accent computation.
Current:
```
    const c = res.creature;
    const r = res.rarity;
    const col = r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color;
    const cx = w / 2;
```
Replace with adding accent.

Edit B: rays and glow tint from col → accent. They use `setTint(col)`. There are two: rays and glow.

Edit C: rainbow tween `if (r === Rarity.Secret)` → `if (r === Rarity.Secret || c.mut === 'rainbow')`.

Edit D: the bonus line combine with collection progress.

Edit E: celebration block.

Let me do them.

Now the rainbow tween condition and the celebration block. Let me view the current lines ~200-230 to edit the rainbow condition.

From earlier reading:
```
    if (r === Rarity.Secret) {
      this.own(
        scene.tweens.addCounter({
          from: 0,
          to: 360,
          ...
```
Let me edit that condition.

Also for a rainbow mutation, `MUTATION_BY_ID['rainbow'].css`? The rarity label uses `RARITIES[r].css` for the text colour; for a rainbow creature the label should hue-cycle. But the label text is `rText` coloured by rarity. Hue-cycling it for rainbow mut makes sense.

Let me edit.

Now the bonus line + collection progress. Current lines around 234-247:
```
    const inc = api.state.creatureIncome(c);
    this.text(cx, y, `Earns ${money(inc)} per second`, { size: 32, color: '#ffd84a' });
    y += 46;
    if (res.bonus > 0) {
      this.text(cx, y, `Discovery bonus: +${money(res.bonus)}`, { size: 26, color: '#9dff5a' });
      y += 40;
    }
```
I'll modify the bonus line to append collection progress when `res.isNew`. And when not new, show a collection progress line? That would add a line. Let me combine: if isNew show "Discovery bonus: +$X  •  Freakdex 12/72 (17%)", else show "Freakdex 12/72 (17%)"? Adding when not new is a line too. Hmm.

Actually, let me keep it minimal: show the progress line only when it's a new discovery (where the bonus line exists), and also always show it... hmm.

Wait, 7.2 says for important discoveries: "Provide collection progress". "Important" discoveries = new/rare/secret/mutation ones. So showing progress on new discoveries is fine. For repeat commons, skip.

Let me combine into the bonus line:
```
if (res.bonus > 0) {
  const cc = collectionCount(api.state.d);
  const cpct = Math.round(collectionPct(api.state.d) * 100);
  this.text(cx, y, `Discovery bonus: +${money(res.bonus)}   •   Freakdex ${cc}/${COLLECTION_TOTAL} (${cpct}%)`, { size: 26, color: '#9dff5a' });
  y += 40;
}
```
Hmm `Discovery bonus: +$1.2K   •   Freakdex 12/72 (17%)` with size 26 and wrap 940-80 could wrap to two lines on narrow. It's 940 wide logical; at size 26 the text is ~ 50 chars * ~14px = 700px. Fine.

But if `res.isNew` is true but bonus is 0? bonus is `discoveryBonus` which is >0 for new discoveries presumably. Could be 0 if... `discoveryBonus` returns some amount. Let me assume >0 for new. If isNew but bonus==0, no progress shown. Acceptable. Actually let me restructure: show progress line whenever `res.isNew || res.isNewSecret || res.newVariant || c.mut` (i.e., an "important" discovery) OR always. Hmm.

Simplest robust: always show the collection progress line, replacing... no, extra vertical space.

Let me instead show it when `res.isNew` (which is the common "discovery" case — every unique combo). That's most new discoveries. And combine with bonus.

Actually, every first-time combo is `isNew`, and there are 1728 combos but only 72 collectible. Most fusions will be `isNew` for a long time. So the progress line shows often. Good.

Let me implement.

Then the celebration block. Current:
```
    // celebration
    const wc = this.win;
    api.fxTop.burst(wc.x, wc.y - 120, col, 20 + r * 6);
    if (r >= Rarity.Legendary || c.mut || res.isNewSecret) api.fxTop.confettiAt(wc.x, wc.y - 200, 40 + r * 10);
```
Replace with tiered version.

Let me do both edits.

Now the improved share card in [share.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/systems/share.ts).

I need to pass `meta` to renderCreatureCard inside shareCreatureCard. Let me fix line 216.

Also the share text could mention the collection progress / secret. Let me update the `text` to include meta.secretName maybe. Keep simple.

Edit line 216.

Now update the `GameApi.shareCreature` signature in modals.ts and the call sites, plus GameScene's implementation.

In modals.ts:
- Import `ShareMeta` from '../systems/share'.
- Change `shareCreature(c: Creature): void;` → `shareCreature(c: Creature, meta?: ShareMeta): void;`
- RevealModal share onClick: `api.shareCreature(c, { isNew: res.isNew, secretName: res.isNewSecret ? creatureName(...) : undefined, found: collectionCount(api.state.d), total: COLLECTION_TOTAL })`. Hmm, secretName should be the family's secret name. `res.isNewSecret` doesn't carry the name. Let me use `EQUIP`... Actually the family name: I can compute from `SECRET_BY_FAMILY`? Not imported. Simpler: for a new secret, show a generic "secret complete" without the name — but the card banner needs a name. Let me get it: the creature's family → `secretFamily(head, body, legs)` from economy, then `SECRET_BY_FAMILY[fam].name`. Is `secretFamily` exported from economy? Let me check imports in modals.ts: from '../game/economy' it imports Creature, baseIncome, ..., but not secretFamily. And SECRETS is imported from data. `SECRETS` is an array of SecretDef with `.family` and `.name`. So I can find: `SECRETS.find(s => s.family === fam)?.name`.

To keep it simple: in RevealModal, if `res.isNewSecret`, find the family from the creature: I need `secretFamily`. Let me add it to the economy import list. Actually `FAMILIES` is imported from collection; each FamilyInfo has head/body/legs. I can find the family whose head/body/legs match the creature. `FAMILIES.find(f => f.head===c.head && f.body===c.body && f.legs===c.legs)?.secret.name`. That works and uses imports already present.

Let me do that.

For CollectionDetailModal: `api.shareCreature(c, { secretName: fam.secret.name, found: collectionCount(st.d), total: COLLECTION_TOTAL })`.

Now GameScene:
- import type ShareMeta.
- `shareCreature(c: Creature, meta?: ShareMeta) { void shareCreatureCard(this, c, meta).then(...) }`

Let me do these edits.

First modals.ts import. Let me add `import { ShareMeta } from '../systems/share';`. Actually it's a type; with `noUnusedLocals` and `isolatedModules`? Using `import type` is safest. Let me use `import type { ShareMeta } from '../systems/share';`.

Let me add it near the other imports.

Now update the RevealModal share call. Let me find it: `onClick: () => api.shareCreature(c),` at around line 258 now. And the CollectionDetailModal one at ~ line 935-ish.

Let me edit the RevealModal one with meta.

Now update the CollectionDetailModal share call. It uses `c: Creature` local. Let me find the current code around there. The onClick was `() => api.shareCreature(c)`. Let me edit with meta. The modal has `api`, `fam`, `st`, `owned`. Let me update.

Now update GameScene's `shareCreature`. Let me edit and add the import.

GameScene line 26: `import { shareCreatureCard } from '../systems/share';`. Change to `import { ShareMeta, shareCreatureCard } from '../systems/share';` — but ShareMeta is a type. With `verbatimModuleSyntax` maybe. Let me check tsconfig. Simpler: `import { shareCreatureCard, type ShareMeta } from '../systems/share';`.

And line 862: `shareCreature(c: Creature) {`. Update.

Let me do both.

Now let me handle the milestone presentation (task 3) and the first-impression (task 4). Let me first do the Hud gating.

Hud changes:
1. Add a field `private advancedShown = false;`
2. At end of constructor: decide gating.
3. Add `revealAdvanced(instant = false)`.
4. Update `update()` badge visibility to gate on advancedShown.

Let me edit Hud.ts.

In the constructor, after `this.shownMoney = state.d.money;`, add:
```
// Progressive disclosure: the meta hubs stay hidden through the guided first
// session and pop in when the player finishes the basics (or straight away for a
// returning player who has already done the tour).
if (state.d.tutorial >= TUT_DONE) this.revealAdvanced(true);
else this.setAdvancedVisible(false);
```
But `TUT_DONE` is in Tutorial.ts — importing Tutorial into Hud creates a dependency. Tutorial imports from ui/theme, ui/uitex, ui/widgets, art, game/state. Hud importing Tutorial is fine (no cycle? Tutorial doesn't import Hud). OK.

Alternatively define the threshold inline as 5. Better to import TUT_DONE for correctness.

Add methods:
```ts
private advancedObjs(): Phaser.GameObjects.Container[] {
  const g: Phaser.GameObjects.Container[] = [this.dailyBtn, this.labBtn];
  if (this.weeklyBtn) g.push(this.weeklyBtn);
  if (this.boostBtn) g.push(this.boostBtn);
  return g;
}

private setAdvancedVisible(v: boolean) {
  for (const o of this.advancedObjs()) o.setVisible(v);
}

revealAdvanced(instant = false) {
  if (this.advancedShown && !instant) return;
  const first = !this.advancedShown;
  this.advancedShown = true;
  for (const o of this.advancedObjs()) {
    o.setVisible(true);
    if (!instant && first) {
      o.setScale(0.25);
      this.scene.tweens.add({ targets: o, scale: 1, duration: 340, ease: 'Back.easeOut' });
    } else o.setScale(1);
  }
}
```
Wait, the buttons may already have a scale from elsewhere? They're created at scale 1. Fine.

But careful: `setScale` on a Button container — buttons are Containers with children positioned relative to center; scaling the container scales around its origin (0,0) which for a Container is its position (the button center). Since Button is created with x,y = center, scaling around center is correct. Good.

Hmm — actually, does Button use `x,y` as center? In Hud, `new Button(scene, x - rb/2, y, {w:rb,h:rb,round:true,...})`. The `x` passed is `x - rb/2` which is the center of the button. So Button's origin is its center. Scaling is fine.

Also, when hidden, the gating must hide the badges. In update, set `this.advancedShown && ready`. Also initially the badges are created with `setVisible(false)`, so fine.

Now `update()`:
```
this.dailyBadge.setVisible(this.advancedShown && this.handlers.dailyReady());
this.weeklyBadge.setVisible(this.advancedShown && this.handlers.weeklyReady());
this.labBadge.setVisible(this.advancedShown && this.handlers.labReady());
```

Now, GameScene must call `hud.revealAdvanced()` when the tutorial completes. Options:
- `this.tutorial.onAdvance = (step) => { if (step >= TUT_DONE) this.hud.revealAdvanced(); }`.
Let me grep for existing onAdvance assignment.

Let me grep `onAdvance` in GameScene.

Let me check the current state of the code and verify the Sprint 4 edits so far.

Let me run typecheck to confirm the Sprint 4 edits so far compile.

Typecheck passes. Let me read the spec's PHASE 9 (first-impression) and PHASE 7/8 for the remaining tasks.

Now let me understand PHASE 9.1 requirements. It says: "Do not show too many systems immediately. Introduce daily rewards, contracts, collection and research at appropriate progression points."

So I need progressive HUD disclosure. Let me look at the platform.ts to verify gameplayStop on hide.

Let me read platform.ts and the relevant GameScene lines around onVis (214-232) — I see onVis calls `Audio.setHidden(true)` and `this.save()` but does NOT call `Platform.gameplayStop()`. That's the PHASE 9.3 fix needed.

Let me read platform.ts.

Now let me look at the PHASE 9.3 requirement. In GameScene onVis (line 214), when `document.hidden` is true, it does NOT call `Platform.gameplayStop()`. Also `onReturn()` calls `state.dailyRollover()`. Let me check `onReturn()` and where gameplayStart is called.

Let me grep for gameplayStart/gameplayStop in the codebase.

So gameplayStart is called at line 260 and 456 in GameScene. gameplayStop is called only in SettingsModal open path (line 744) and in platform.ts during ads. Per PHASE 9.3, we should call gameplayStop on document hide (visibilitychange hidden). Let me modify onVis to call Platform.gameplayStop on hide, and onReturn to call gameplayStart.

Let me look at line 255-265 and 450-460 and 740-760 to see the context.

Let me read the save/state shape and the onReturn handler.

Now I have a clear view. Let me design the progressive HUD disclosure.

Signals available:
- `d.tutorial` (0..5), persisted
- `collectionCount(d)` / `familyMut`
- `d.pods` occupied / `d.podCount` (START_PODS)
- `d.upgrades` purchased count
- `d.stats.sold`, `d.stats.mutants`
- `d.created` (number of creatures created)

Let me check collection.ts helpers to be sure of names. Let me grep.

Now I understand the collection model. Let me implement progressive HUD disclosure.

I'll add unlock logic based on persistent progression. Design:

- `dex` (collection): unlocked once the player has created at least 1 creature, i.e. `d.created >= 1` OR tutorial step >= 3 (after first reveal). Actually the first creature is created at fuse, then revealed. `d.created` counts creatures created. Let me verify `created` increments on fuse. Let me grep.

Actually let me think in terms of the tutorial step which is the clearest:
- Step 0: welcome
- Step 1: grab parts
- Step 2: fuse
- Step 3: place in pod (after reveal)
- Step 4: upgrades
- Step 5: done

So:
- Settings: always visible (needed for audio). 
- Upgrades (SHOP): always? The tutorial step 4 points at the upgrades button, so it must be visible. Keep always visible.
- Dex (collection): reveal at step >= 3 (after first creature reveal) — the player just made their first freak, so introducing the collection makes sense.
- Daily: after tutorial done (step >= 5) OR after first pod placed. Hmm. The spec wants them at "appropriate progression points". Let's say daily unlocks when tutorial is done (they've learned the loop). Actually we want to introduce them gradually AFTER the tutorial, not all at once.
- Weekly contracts: later — e.g., after collecting N creatures or after reaching a certain money.
- Research lab: after collecting some creatures / a milestone.

To avoid all four popping at once at tutorial completion, stagger by progression:
- dex: `tutorial >= 3` (right after first reveal — teaches collection early)
- daily: `tutorial >= TUT_DONE` (loop learned) 
- weekly: `tutorial >= TUT_DONE && collectionCount >= 3` (a few discoveries in)
- lab: `tutorial >= TUT_DONE && collectionCount >= 6` (research is advanced)

Hmm but weekly/lab could need badges. Actually the labs's `labReady()` and weekly `weeklyReady()` are shown as badges. If the button is hidden, badge hidden too.

But we also must make sure that once unlocked, they persist. Since these depend on persisted state, they persist.

However there's a subtlety: pod placement step 3, upgrade step 4. The weekly/lab require tutorial done. That's fine.

Actually, wait — I want the progression to feel natural and also testable. Let me define an unlock function in Hud (or a small helper). The Hud has access to `gs` (GameState) which has `d`. But collectionCount needs import. Hud currently imports from economy and state only. I can import `collectionCount` from '../game/collection'.

Let me add a method in Hud: `private unlocked()`. But `update()` is called every frame; computing collectionCount each frame iterates 12 families — cheap. But toggling visibility each frame is fine (setVisible).

Actually simpler: compute in `update()` and set visibility. But also the initial constructor state: after construction the buttons should reflect unlock state. Since `update` is called every frame from GameScene.update, they'll be set. But there might be a frame where all are visible. Let me also call an update at end of constructor. Actually let me have GameScene call `hud.update(...)`. Let me check GameScene.update calls hud.update.

Let me grep for `this.hud.update`.

Let me look at lines 290-310 (dex badge / pendingCollectionMilestones) and around 840-870 (collection milestone claim), and the `openReveal` region and where `d.created` might be. Let me read lines 520-620 to see openReveal fully, and 830-880.

Actually, let me focus. I need to:
1. Implement progressive HUD disclosure.
2. Add collection milestone presentation (in-game celebration + FREAKDEX badge count).
3. Add Platform lifecycle stop/start on visibility.
4. Write ff-discovery harness.
5. Verify + report.

Let me look at the milestone handling to understand what "milestone" task means. Let me read lines 285-310 and 830-880.

Interesting — `claimCollectionMilestone` already does a fanfare + confettiAt + payout. So the milestone claim already has a celebration. Per the summary "milestone (pending): Collection milestone presentation — in-game celebration + FREAKDEX badge count." So maybe enhance: the celebration exists but maybe weak; and "FREAKDEX badge count" — show number of badges earned in the dex header.

Let me look at the DexModal to see whether it shows a badge count. Let me search modals.ts for badge.

Actually let me be systematic. Let me look at what's there: `pendingCollectionMilestones`, `claimCollectionMilestone` in state.ts. And DexModal rendering of badges.

Let me grep for 'badge' in modals.ts and state.ts.

Let me look at the DexModal (modals.ts around 620-780) to see how badges are presented, and the collection milestone presentation.

Let me read modals.ts lines 620-800.

OK. The milestone presentation already exists via `pendingCollectionMilestones` + claim button + `claimCollectionMilestone` (fanfare + confetti). The "milestone" task per the summary is "Collection milestone presentation — in-game celebration + FREAKDEX badge count." 

So the missing part is:
1. In-game celebration when a milestone is *reached* (not just claimed). Currently a badge appears on the dex button via `dexBadge` and pending milestones. But there's no in-game celebration when reaching a milestone while playing.
2. FREAKDEX badge count — show the number of earned badges (collectionAwards length) in the dex header.

Let me focus on this: add an in-game celebration banner/popup when a collection milestone becomes reachable (i.e., pendingCollectionMilestones grows), plus a badge count in the dex header.

Actually, re-reading the summary: "milestone (pending): Collection milestone presentation — in-game celebration + FREAKDEX badge count."

Let me design:
- Add a `banner()` celebration when a new collection milestone is unlocked. In GameScene.update, we already check `this.state.pendingCollectionMilestones().length > 0`. We can track the last count and when it increases, fire a banner + confetti + Audio.fanfare.

Let me look at the `banner()` method.

Let me read GameScene banner/pumpBanners (~1075).

Now let me implement. I'll plan the edits:

### A. Platform lifecycle (PHASE 9.3)
In `onVis`, hidden branch: add `Platform.gameplayStop();`. On return, `onReturn()` — re-start gameplay. But careful: gameplayStop/Start are guarded by `playing` flag and SettingsModal also uses them. Simple: in hidden branch call `Platform.gameplayStop()`, and in the visible branch, before onReturn, call `Platform.gameplayStart()`. But if a Settings modal is open when returning... SettingsModal stops gameplay and starts on close. If the player tabs away while settings open, then returns, gameplayStart would be called while settings still open. That's a minor edge; the SDK treats gameplayStart/stop as a boolean anyway. To be safe, only call gameplayStart on return if no modal open. Actually, simplest and safe: in the visible branch, call `Platform.gameplayStart()` after `Audio.setHidden(false)`. Given `gameplayStart` sets playing=true and calls SDK; if settings modal later closes it calls gameplayStart again (no-op since playing already true). Fine.

Hmm, but if a modal (Settings) is open, gameplay should be stopped. Returning calls gameplayStart incorrectly. Let me guard: `if (!Modal.anyOpen) Platform.gameplayStart();`. That's reasonable.

### B. Progressive HUD disclosure (PHASE 9.1)
Add to Hud a method to determine which controls to reveal, and toggle visibility. I'll add to `Hud.update()` visibility logic driven by state, plus a helper on GameState or a local function.

Design of unlock thresholds (persistent, derived):
- `settings`: always
- `upgrades` (SHOP): always (tutorial points at it)
- `dex` (collection): tutorial step >= 3 (after first reveal) — teach collection right after the first freak.
- `daily`: tutorial step >= TUT_DONE (5) — after basics learned.
- `weekly`: tutorial done AND collectionCount >= 3
- `lab`: tutorial done AND collectionCount >= 6
- `boost`: always when ads available? Boost is optional; reveal after a bit. Let's keep boost visible whenever ads available but gate until tutorial done? Hmm, the boost is a monetization button; showing it early is fine. But progressive disclosure says don't overwhelm. I'll reveal boost at tutorial done as well.

Wait, but there's a subtlety: what about existing players who already have things? They'd have tutorial=5 and collectionCount high, so they'd see everything. Good.

But there's a risk: if `dex` is hidden until step 3, but the dex badge visibility is set in GameScene regardless. Need to hide badge too when button hidden. Since badge is a child container added to Hud, I should set its visibility accordingly. Currently `dexBadge.setVisible(...)` is set in GameScene.update at badgeT interval. If dexBtn hidden, we want to hide badge too. Simplest: in Hud.update, if a button is hidden, hide its badge. But GameScene sets badges independently. Order: GameScene calls `this.hud.update(...)` at line 289, then badge update at 297-302. So GameScene's badge set happens after. Hmm that would override.

Better approach: incorporate unlock into the badge logic too. Or make Hud.update() set visibility and have GameScene's badge logic also respect unlock. Cleaner: expose a public method `Hud.unlocked()` returning the set, and in GameScene badge code gate on it. Actually simplest: do the visibility toggling inside Hud.update (which runs each frame), and for badges, gate in GameScene using the same helper.

Let me add to Hud:
```ts
/** Which of the secondary systems the player has unlocked (progressive disclosure). */
unlocked(): { dex: boolean; daily: boolean; weekly: boolean; lab: boolean; boost: boolean } {
  const d = this.gs.d;
  const done = d.tutorial >= TUT_DONE;
  const found = collectionCount(d);
  return {
    dex: d.tutorial >= 3,
    daily: done,
    weekly: done && found >= 3,
    lab: done && found >= 6,
    boost: done,
  };
}
```
But Hud importing TUT_DONE from './Tutorial' — that creates a scene import; Tutorial imports GameState etc. Should be fine (no cycle with Hud? Tutorial imports scene stuff, Hud imports Tutorial => potential circular? Tutorial imports '../ui/widgets', '../game/state', etc. Hud imports Tutorial only for the constant. Circular import risk: Tutorial doesn't import Hud, so fine.)

Actually to avoid coupling, I could just use the literal 5. But better to import TUT_DONE. Hmm, but GameScene imports both. Let me define the unlock thresholds in Hud using TUT_DONE constant imported from Tutorial. That's clean.

Wait—Hud is constructed before Tutorial in GameScene (line 122 Hud, line 139 Tutorial). Import order doesn't matter for module constants.

Then in `update()`:
```ts
const u = this.unlocked();
this.dexBtn.setVisible(u.dex);
this.dexBadge.setVisible(u.dex && <badge condition>);
...
```
But `update()` currently sets `this.weeklyBadge.setVisible(this.handlers.weeklyReady())`. I'll change to include unlock.

For dexBadge: its visibility is set in GameScene (line 301). Better to move dex badge logic into Hud.update too? The dex badge depends on `dexScore` vs `dexSeen` which lives in GameScene. Hmm. Alternatively, gate in GameScene: `this.hud.dexBadge.setVisible(this.hud.unlocked().dex && (...))`. But then order: Hud.update runs first (frame) and would set dexBadge hidden when locked; GameScene then sets it with unlock gating, consistent.

Actually simpler: In GameScene badge block:
```ts
const u = this.hud.unlocked();
this.hud.badge.setVisible(u.upgrades && this.canAffordSomething()); // upgrades always true anyway
this.hud.dexBadge.setVisible(u.dex && (pending || scoreChanged));
```
Hmm but upgrades badge is on the upgrades button - always visible. leave as is.

Let me keep it minimal:
- Hud.update handles button visibility + weekly/lab/daily badges gating.
- Hud.update also handles dexBadge gating using a callback? No — dexBadge depends on GameScene state.

Alternative minimal approach: Make `Hud` own the badge visibility fully by adding a `badgeFlags()` handler? That's more refactoring.

Let me instead just gate all badge visibility inside Hud.update using `unlocked`, and for the dex badge, pass a handler `dexReady: () => boolean` like the others. That is consistent with the existing pattern (dailyReady/weeklyReady/labReady). Let me add `dexReady` to HudHandlers and wire it in GameScene to `() => this.state.pendingCollectionMilestones().length > 0 || (dexScore > this.dexSeen && this.dexSeen > 0)`.

That's clean and removes the badge logic out of GameScene.update. But `this.dexSeen` is a GameScene private. The handler closure can read it. 

So:
- Add `dexReady: () => boolean;` to HudHandlers.
- In Hud.update: `this.dexBadge.setVisible(u.dex && this.handlers.dexReady());`
- Remove dexBadge setting from GameScene.update badge block (keep badge for upgrades).

Wait, GameScene.update badge block also sets `this.hud.badge` (upgrades affordance). Keep that.

Let me now decide the unlock thresholds more concretely and make them feel right:

Actually, reconsider daily: `maybeOpenDaily` opens the daily hub on a new day. And the tutorial step 4 says "buy UPGRADES". Daily unlocks at tutorial done. Good.

But hmm: is it too late? A brand-new player finishing tutorial gets daily immediately (tutorial >= 5). That's fine — staggered: dex at step 3, daily at done, weekly at 3 discoveries, lab at 6 discoveries. Nice gradual ramp.

Also consider: the `daily` button currently is the big "DAILY" button in second row. Hiding it when locked is fine.

Now `boost`: gate at `done`. But `boostBtn` may be undefined (no ads). Handle with `?.`.

Now the visibility toggling: buttons are Button (Container) - `setVisible` exists. Badge containers also have setVisible.

Also, when a button is hidden, its badge must hide. Covered.

One concern: initial frame. Hud.update is called each frame from GameScene.update, so within one frame it's set. But between create() and first update, buttons are visible. Minor flash, acceptable. Actually to avoid a flash on load, call the visibility sync at end of constructor. Let me expose a private `syncVisibility()` and call it in constructor and in update. 

Hmm, but constructor is called before Tutorial created; `this.gs.d.tutorial` is loaded from save though, so fine.

Let me write Hud changes:

Add import: `import { collectionCount } from '../game/collection';` and `import { TUT_DONE } from './Tutorial';`

Add to HudHandlers: `dexReady: () => boolean;`

Add method:
```ts
/** Progressive disclosure: which systems this save has grown into. */
unlocked() {
  const d = this.gs.d;
  const done = d.tutorial >= TUT_DONE;
  const found = collectionCount(d);
  return {
    dex: d.tutorial >= 3,
    daily: done,
    weekly: done && found >= 3,
    lab: done && found >= 6,
    boost: done,
  };
}
```

In update(), before badges:
```ts
const u = this.unlocked();
this.dexBtn.setVisible(u.dex);
this.upgradesBtn.setVisible(true);
this.weeklyBtn.setVisible(u.weekly);
this.dailyBtn.setVisible(u.daily);
this.labBtn.setVisible(u.lab);
this.boostBtn?.setVisible(u.boost);
this.dexBadge.setVisible(u.dex && this.handlers.dexReady());
this.dailyBadge.setVisible(u.daily && this.handlers.dailyReady());
this.weeklyBadge.setVisible(u.weekly && this.handlers.weeklyReady());
this.labBadge.setVisible(u.lab && this.handlers.labReady());
```

And call this in constructor too? update requires dt & storm args. I'll factor the visibility into a private method `syncReveal()` that update calls, and also call once at end of constructor. Actually simplest: at end of constructor call `this.syncReveal()`.

Hmm, but `unlocked()` reads `this.gs.d.tutorial` — during the very first run, tutorial=0 => dex/daily/weekly/lab/boost all hidden, upgrades+settings+money shown. Good first impression: clean.

Wait — but the event pill and money remain. Good.

Now, GameScene: wire `dexReady`. And remove `this.hud.dexBadge.setVisible(...)` line from update (since Hud.update now manages it). But careful: dexScore computation uses `this.state.d.parts.length...`. Move that into the handler.

Let me change GameScene badge block:
```ts
if (this.badgeT <= 0) {
  this.badgeT = 0.5;
  this.hud.badge.setVisible(this.canAffordSomething());
}
```
and add handler `dexReady: () => { const d = this.state.d; const dexScore = d.parts.length + d.secrets.length*100 + collectionCount(d)*1000; return this.state.pendingCollectionMilestones().length > 0 || (dexScore > this.dexSeen && this.dexSeen > 0); }`.

But `collectionCount` already imported in GameScene. Good.

Now there's also the `dexSeen` primitive. It's set at openDex (line 738) and used at 300. Keep.

### C. Milestone celebration (task: milestone)
Add in-play celebration when new pending collection milestones appear. In GameScene.update, in the badge block (every 0.5s), detect increase in pending count and fire celebration + banner.

Actually better: detect where milestones become reachable. They become reachable on discovery (claimCollectionMilestone) and possibly on load. Let me track `this.milestoneSeen` count.

Add field `private milestoneSeen = -1;` initialized in create. In update badge block:
```ts
const pend = this.state.pendingCollectionMilestones();
if (this.milestoneSeen < 0) this.milestoneSeen = pend.length;
else if (pend.length > this.milestoneSeen) {
  this.milestoneSeen = pend.length;
  this.celebrateMilestone(pend[pend.length - 1]);
}
```
Wait, pending is filtered by not-yet-claimed and goal reached. When player claims, count drops. When new one reached, count increases. Initially set to current to avoid celebrating on load. Good.

`celebrateMilestone`:
```ts
private celebrateMilestone(m: CollectionMilestone) {
  Audio.fanfare();
  const cx = this.scale.width / 2;
  const cy = this.scale.height * 0.42;
  this.fxTop.confettiAt(cx, cy, 60);
  this.fxTop.ring(cx, cy, 0xffd84a, 2.4);
  this.fxTop.flash(0xffd84a, 0.3, 320);
  this.cameras.main.shake(240, 0.004);
  this.banner('FREAKDEX MILESTONE!', '#ffd84a', 'icon:book');
}
```
Hmm, but banner waits while a reveal modal is open (pumpBanners). The reveal is where the milestone is usually triggered, so banner queues nicely. Good. But confetti/flash fire immediately behind the reveal modal. That's ok-ish; fxTop depth 3000, reveal modal depth? Modal depth likely high. Acceptable.

Actually the milestone becomes reachable right after claimCollectionMilestone? No—after a discovery. In openReveal path, the discovery updates familyMut → new milestone may become reachable. That happens when? Let me check where familyMut gets updated — in `discover`/`onNewPart`? Actually `claimCollectionMilestone` is manual. The `familyMut` updates happen in state when a creature is fused/placed. Let me check. Search `familyMut`.

Anyway, the detection in update() at 0.5s cadence will catch it and celebrate. Good enough and robust.

Now there's a subtlety: `pendingCollectionMilestones()` is also true at load for a returning player who never claimed. Initial milestoneSeen set to that count → no celebrate. Good.

But wait: if a player has 2 pending, claims both (count→0), then reaches a new one (count→1). milestoneSeen goes 2→? We set milestoneSeen = pend.length only when pend.length > milestoneSeen. After claiming to 0, milestoneSeen stays 2. Then new reachable → pend.length=1, which is NOT > 2, so no celebration. Bug.

Fix: track the set of pending ids, or track max ever reached. Better: track a Set of ids we've celebrated. Use `private milestoneSeen = new Set<string>();`. On each check, for each pending id not in set: add + celebrate. Also initialize: on load, seed the set with currently pending ids (so we don't celebrate old ones). Hmm, but a returning player might have pending ones we don't want to spam. Seed at create.

```ts
private milestoneCelebrated = new Set<string>();
// in create: this.milestoneCelebrated = new Set(this.state.pendingCollectionMilestones().map(m=>m.id));
```
Then in badge block:
```ts
for (const m of this.state.pendingCollectionMilestones()) {
  if (!this.milestoneCelebrated.has(m.id)) {
    this.milestoneCelebrated.add(m.id);
    this.celebrateMilestone(m);
  }
}
```
But careful: on first create() we seed so no celebration for pre-existing. But create() runs on rotation/restart too — re-seed would suppress a legit new milestone across a rotation? Rotation is rare; and the milestone would already be in the set (we only re-create the Set from current pending, losing history). Eh, acceptable but let me persist across scene restarts by making it an instance field reset in create only when not already set? Actually create() resets per-run state. Rotation restarts the scene, losing the set. If a milestone got reachable before rotation and unclaimed, on restart it's pending and seeded → no celebration (already celebrated before rotation presumably). Fine.

Simpler and correct enough.

Now "FREAKDEX badge count" — show count of earned badges in DexModal header. Add to `collection()` header line the number of earned badges: `collectionAwards.length`. Actually badges earned = `d.collectionAwards.length`. Add e.g. `Badges ${d.collectionAwards.length}/${COLLECTION_MILESTONES.length}`.

Let me add to the header text in DexModal.collection:
```ts
txt(scene, this.w/2, 138, `Creature Collection    ${found} / ${COLLECTION_TOTAL}    (${pct}%)    •    Badges ${d.collectionAwards.length}/${COLLECTION_MILESTONES.length}`, {...})
```
Hmm that may be long. Maybe a second line. Portrait header at y=138, strip at 210/198. Tight. Let me put badges count on the same line but smaller? The text size is 34 portrait; string gets long. Let me instead add it as a separate small line just below, e.g., at y=170 portrait... but stripY is 210 (portrait) /198 (landscape). So y=174 portrait / 158 landscape would fit. Let me add:
```ts
this.page.add(txt(scene, this.w/2, portrait?172:160, `FREAKDEX BADGES ${d.collectionAwards.length} / ${COLLECTION_MILESTONES.length}`, { size: portrait?22:18, color:'#ffd84a' }));
```
Good.

Now, is `COLLECTION_MILESTONES` imported in modals.ts? Yes it is (line 745 uses it). Good.

### D. Harness ff-discovery
New harness verifying: reveal tiers and share card. Let me design checks:
- Set tutorial done.
- Craft a rare/mutation creature via debug and open reveal? That's involved. Maybe simpler: check the `festivity` behavior indirectly by forcing a reveal and counting fx? Hard.

Alternative: The harness can test the pure functions? `festivity` is not exported. Hmm.

Given time, the harness could:
1. Verify progressive HUD disclosure: at tutorial 0 only settings/shop visible; after setting tutorial=5 + collectionCount>=6, all visible; and measure sizes.
2. Verify share card renders (call `api.shareCreature` with meta) — but that triggers navigator.share / download. Hard to assert. Could stub navigator.share / anchor click.

Hmm. Let me think about what's realistic. The existing harnesses use `window.__ff` debug helpers. Let me check exposeDebug to see what's available.

Let me read exposeDebug fully (lines 1145-1200).

OK. Now let me check how `fuse()` works and whether I can force a mutation. Let me look at the fuse function to see how mutation is rolled, and whether there's a way to force. Let me read fuse region (~400-540).

Actually for the harness I can drive fusions repeatedly with `__ff.fill` + `__ff.fuse`, and check reveal modal appears with appropriate celebration. To test tiers deterministically is hard due to RNG. 

Simpler & robust harness plan (ff-discovery.mjs):
1. Load game, enter Game.
2. Progressive disclosure: 
   - Fresh save (localStorage cleared) → assert only settings/upgrades/money visible; dex/daily/weekly/lab hidden.
   - Set tutorial=5 → assert daily visible, dex visible (tutorial>=3), weekly hidden (found<3), lab hidden (found<6).
   - Grant 6 collection entries via state.d.familyMut → assert weekly + lab visible.
   - Assert sizes/overlaps still fine.
3. Reveal celebration: 
   - Force a reveal by fusing fresh (RNG). Instead, directly call the reveal path? `__ff` exposes `scene`, so I can call `scene.openReveal(...)`? It's private but JS runtime allows. Actually `openReveal` is a private TS method — accessible at runtime via `scene.openReveal`. But it needs a FuseResult. Hmm.
   - Simpler: drive a real fusion: `__ff.fill(['h_blob','b_jelly','l_tentacle'])` then `__ff.fuse()`, wait, then a RevealModal should open. Then check `Modal.open` has a RevealModal and that fx objects were created (hard).
   - For celebration tiers, I could stub `scene.fxTop` to count calls. E.g., replace `scene.fxTop.burst = (...)=>{count++}`? The Fx methods are on the prototype; I can spy: `const orig = scene.fxTop.burst; let n=0; scene.fxTop.burst = (...a)=>{n++; return orig.apply(scene.fxTop,a)}`. Then trigger reveal and assert n>0. And for a common creature (no mutation, low rarity) festivity.confetti=0 → confettiAt not called. Hard to control rarity though.

Given constraints, I'll test:
- reveal opens and fx bursts are fired (celebration present).
- share card: call `scene.shareCreature(creature, meta)` with navigator.share stubbed and anchor-click stubbed → assert a canvas/dataURL was produced (or that the stub was called). Actually shareCreatureCard resolves boolean; if navigator.share missing it falls back to download via `<a>`. Let me read share.ts to know how to assert.

Let me read share.ts.

Now I'll implement the remaining Sprint 4 work. Starting with the platform lifecycle fix (PHASE 9.3).

Now the progressive HUD disclosure in Hud.ts.

Now add the `unlocked()` method and `syncReveal()` and call it in update + constructor. Let me edit update() and add methods before it.

Current update() badge lines:
```ts
    this.dailyBadge.setVisible(this.handlers.dailyReady());
    this.weeklyBadge.setVisible(this.handlers.weeklyReady());
    this.labBadge.setVisible(this.handlers.labReady());
    this.eventPill.setVisible(stormLeft > 0);
```

Replace with syncReveal() call.

Add methods after makeBadge (before coinWorld).

Also call syncReveal() at end of constructor (after this.shownMoney = state.d.money;).

Let me do these edits.

Now update the badge lines in `update()` to use `syncReveal()`.

Now wire the `dexReady` handler in GameScene and remove the dex badge from the update loop.

Now I need to add `dexReady()` and `checkCollectionMilestones()` and `celebrateMilestone()` methods. Also add field `milestoneCelebrated` and initialize in create().

Let me look at where `dexSeen` is used (line 738 area) and openDex. Let me read around 730-745.

Now add methods. I'll add `dexReady()`, `checkCollectionMilestones()`, `celebrateMilestone()` near openDex/claimCollectionMilestone. Let me add them right after openDex (line 744).

Also add the field `private milestoneCelebrated = new Set<string>();` near other fields and initialize in create().

Let me add field near `private dexSeen = 0;` (line 60).

Now initialize `milestoneCelebrated` in create() — seed with current pending milestone ids. Let me add after `this.bannerBusy = false;` in create (line ~86).

Now add the `dexReady`, `checkCollectionMilestones`, and `celebrateMilestone` methods after `openDex`.

I used `CollectionMilestone` type — need to import it. Currently GameScene imports from '../game/collection': `import { collectionCount, collectionReward } from '../game/collection';`. Add `CollectionMilestone` type import.

Also `Platform.happytime()` — is happytime appropriate here? It's a CrazyGames SDK call for happy moments. Yes, suitable. It's fine.

Let me update the import.

Now add the FREAKDEX badge count to the DexModal header.

Now run typecheck to catch issues.

Typecheck passes. Now let me verify the dev server is still running; the summary says it's running at 127.0.0.1:5287. Let me check.

Actually let me first check whether there's a running dev server. Let me just curl it.

Let me check terminals status. I'll run a quick check via Invoke-WebRequest.

Actually, let me write the ff-discovery harness first, then run all harnesses.

But before that, one concern: `happytime()` in celebrateMilestone. The CrazyGames happytime throttles (max once per 3 min per docs). Fine.

Another concern: The `banner()` uses `this.banner('FREAKDEX MILESTONE: ...')`. The banner text is long; `showBanner` computes width = min(width-60, text.length*26+220). For text length ~40 → 40*26+220=1260, min(width-60). On 1080 canvas → 1020. Text size 38 → "FREAKDEX MILESTONE: Collect 25% of all freaks!" ~46 chars * ~19px = ~874px, fits within 1020. OK.

Now, potential issue: the milestone label may be long e.g. "Collect 100% — the complete FREAKDEX". "FREAKDEX MILESTONE: Collect 100% — the complete FREAKDEX!" = 57 chars → width 57*26+220 = 1702 → min(width-60)=1020. Text at size 38 ≈ 57*19=1083 > 1020 - so it'd overflow slightly. Minor. Not critical. Could shorten banner to just "FREAKDEX MILESTONE REACHED!" and rely on the dex badge. Let me simplify to avoid overflow: `FREAKDEX MILESTONE!` plus maybe not the label. Hmm, but the label is informative. Let me keep it shorter: banner 'FREAKDEX MILESTONE REACHED!' and the DexModal shows which. Actually knowing which milestone is nice. Compromise: banner `MILESTONE: ${m.label}`. Still long for c100.

I'll keep `FREAKDEX MILESTONE!` as banner text and let the dex modal show the detail. But then `m` param unused → noUnusedLocals? Parameters aren't flagged by noUnusedLocals (that's noUnusedParameters). Actually `noUnusedLocals` doesn't flag unused function parameters by default; `noUnusedParameters` does. Let me check tsconfig. Safer to use m.

I'll keep using m but with a shorter prefix: `this.banner(`MILESTONE! ${m.label}`, ...)`. Length still long for c100.

You know, let me just leave as is; overflow is a cosmetic edge for the 100% case and the banner auto-sizes to canvas width with the text possibly slightly wider. Actually let me check showBanner: it sets container width based on text length, and the text itself has no wrap. If text wider than panel, it overflows the panel but is still centered and visible. Not a crash. Acceptable but sloppy.

Let me shorten the banner text to avoid it for the common cases: use `FREAKDEX MILESTONE!` and ignore label in the banner but include the label — hmm.

Decision: banner text = 'FREAKDEX MILESTONE REACHED!'. And keep m used by adding the label into the fx? No. I'll change celebrateMilestone signature to take m and use it only for nothing... that would be unused param. Let me just not pass m: `private celebrateMilestone()`. But then checkCollectionMilestones calls `this.celebrateMilestone(m)` — unused m there is fine (it's used for the set). Let me keep m in checkCollectionMilestones for the set.

Simplest: keep signature `celebrateMilestone(m: CollectionMilestone)` and use it in banner but truncate: 
```ts
const short = m.label.length > 34 ? m.label.slice(0, 33) + '…' : m.label;
this.banner(`MILESTONE! ${short}`, '#ffd84a', 'icon:book');
```
Good — bounded. Let me do that.

Also note: the `…` char may not render in the font. Use '...'.

Let me edit.

Now check the dev server status. Let me verify it's running.

Dev server is up. Now let me write the ff-discovery harness. Let me check an existing harness fully to match style — I have partial content of ff-research.mjs. Let me read the rest of it to reuse patterns (how it closes modals, how it reports failures, exit code).

Let me read the full ff-research.mjs.

Now I'll write the ff-discovery harness. It should test:
1. Progressive HUD disclosure across progression states.
2. Discovery celebration (reveal fx fired, tier scales).
3. Share card rendering with meta (stub navigator.share & anchor).

For the reveal tier test: I can directly test `festivity` indirectly? Not exported. Instead I'll test the observable outcome: instrument `scene.fxTop` methods to count calls, force a reveal, and assert bursts happened. Also assert that low-rarity/common reveal fires fewer effects than a legendary/secret one. To control rarity, I can call `scene.openReveal` directly with a crafted FuseResult? openReveal is private but accessible at runtime.

Let me check openReveal signature and what it does with res. Let me read openReveal (~540-620).

For the harness, a robust approach for the celebration test:

Instead of trying to control rarity, I can test the `festivity`-driven behavior indirectly by instrumenting fx calls and forcing reveals via `openReveal` with crafted FuseResult objects of different rarities.

`openReveal(res)` takes a `FuseResult`. Let me check the FuseResult type in state.ts. Fields used: creature, rarity, isNew, isNewSecret, newParts, bonus, featuredMutation, featuredRecipe, newVariant.

I can craft: `{ creature: {head:'h_blob',body:'b_bean',legs:'l_stubby',mut:null}, rarity: Rarity.Common (0), isNew:false, ... }`.

But `openReveal` calls `Audio.reveal(res.rarity)` and creates a RevealModal. RevealModal reads parts/families. Should be fine for a valid trio. But RevealModal may need the tutorial at step... Actually `this.tutorial.on('reveal')` is called.

Hmm, RevealModal might do a lot. Also only one modal at a time? Modal.open array; RevealModal pushes. Opening multiple without closing would stack. I'll close between.

Instrumenting fx: in page.evaluate, wrap `sc.fxTop.confettiAt`, `.ring`, `.flash`, `.burst` to count. Then call `sc.openReveal(...)` twice with different rarities and compare counts. Then assert monotonic increase (legendary > common).

But wait: `festivity` for common rarity (0) and no mutation → tier 0 → confetti 0, rings 0, flash 0, shake 0. burst still fires (18 + r*6 = 18). So common: confettiAt not called. Legendary with no mut → tier 2 → confetti 48, rings 2, flash 0.28. Secret → tier3.

So I can assert: for a common/no-mut reveal, `confettiAt` count = 0; for a legendary/no-mut reveal, `confettiAt` count = 1 (called once with fest.confetti). And `scene.cameras.main.shake` is a method — hard to instrument. Skip.

Also for a golden mutation common → tier 1 → confetti 22, rings 1.

Great, that's a deterministic test of the tiering.

Rarity enum values: let me check data.ts Rarity ordering: likely Common=0, Uncommon=1, Rare=2, Epic=3, Legendary=4, Mythic=5, Secret=6? Let me verify.

Good. Rarity values confirmed.

Now, for the reveal test, `creatureRarity` is what matters for `res.rarity`? Actually `RevealModal` uses `res.rarity`? Let me check RevealModal constructor to know which field drives `r`. In the summary, RevealModal: `const accent = c.mut ? ...`, `const fest = festivity(r, c.mut)`. What's `r`? Probably `res.rarity` or `creatureRarity(...)`. Let me read the RevealModal constructor.

Good. So `res.rarity` drives `r`. For the harness, I can craft FuseResults with arbitrary rarity and call `sc.openReveal(res)`.

However, `RevealModal` uses `api.state.creatureIncome(c)` and CreatureView with creature parts; must be a valid trio. I'll use `h_blob`/`b_bean`/`l_stubby` (all Common, so creatureRarity would be Common, but I pass rarity explicitly).

Wait, `openReveal` calls `Audio.reveal(res.rarity)` — fine. RevealModal is `closable: false`, so I'll close it manually via the `close()` method (Modal has close?). Let me check Modal.close exists. In ff-research they call `m.close && m.close()`. OK.

Also each RevealModal registers with Modal.open; opening without closing would stack. I'll close after measuring.

Now instrumentation: wrap fxTop methods. But `celebrateMilestone` also uses fxTop and might fire during the test — it only fires when pending milestones change, which won't happen during reveal test unless the creature completes a family. With h_blob/b_bean/l_stubby => might be a real family ("Gloop"?). The reveal modal doesn't mutate state (I'm calling openReveal directly, not fuse), so no familyMut change → no pending change. Good.

Also `Audio` requires user gesture? Audio is procedural; in headless with --mute-audio it should be fine (already used in other harnesses).

Let me now write the harness.

Plan for ff-discovery.mjs:

Devices: port390x844, port320x568, land844x390, desktop1366.

Steps per device:
1. Launch, clear storage, reload, Title→Game.
2. Progressive disclosure tests (fresh save):
   - `hud.unlocked()` → all false except... dex false, daily false, weekly false, lab false, boost false.
   - Check visibility: settings visible true, upgrades visible true, dex hidden, daily hidden, weekly hidden, lab hidden.
3. Set tutorial = 3 (via __ff.step(3) but that shows tutorial bubble... use direct state mutation: `sc.state.d.tutorial=3`). Then wait a frame. dex visible true, daily/weekly/lab hidden.
4. Set tutorial = 5. dex visible, daily visible, weekly hidden, lab hidden.
5. Grant collection: set `sc.state.d.familyMut = { <fam1>: ['normal'], <fam2>: ['normal'], <fam3>: ['normal'] }`. Need family ids. FAMILIES family ids — from SECRET_BY_FAMILY. Let me get the family keys at runtime: `sc.state`? Hmm we can compute via importing? In page we only have window. But `window.__ff.state` is the state. Family ids: I can read `Object.keys(s.d.familyMut)`. To set arbitrary valid families, I need family ids. Alternatively use the collection helper via the game: is `collectionCount` reachable? Not exported to window. But I can import nothing.

Hmm. I can read family ids from the dex: `sc.children`... too complex. Simpler: expose family ids? Not needed — I can just set `familyMut` using keys I derive from the game's own data. Is there any window-exposed access to FAMILIES? No.

Alternative: use `__ff.fill` + `__ff.fuse()` repeatedly to organically collect. That's slow/RNG.

Better: I can access the module via the scene? The scene imports collection functions; but they're not on the instance.

Hmm. Let me just add family ids into debug helper? That changes source. Or I can compute family ids from PARTS? Also not exposed.

Wait — I can read the family ids from the DexModal's rendering or from `sc.state.d.familyMut` after a discovery. Not helpful for a fresh save.

Option: Use known family ids from data. Let me find SECRET_BY_FAMILY family ids in data.ts.

Let me grep for `family:` in data.ts.

Family ids: 'classic', 'goo', 'fluff', 'toy', 'bog', 'sprout', 'retro', 'mecha', 'harvest', 'phantom', 'alien', 'astral'.

So in the harness I can set `sc.state.d.familyMut = { classic: ['normal'], goo: ['normal'], fluff: ['normal'] }` → collectionCount = 3 → weekly unlocked. Then add 3 more → 6 → lab unlocked.

Good, deterministic.

Now visibility reading: Button is a Container; `visible` property. `h.dexBtn.visible`. Also check `hud.unlocked()`.

Also check badges: `h.dexBadge.visible` etc.

6. Overlap/size check like ff-research for the visible set.

7. Reveal celebration tier test:
   - Instrument fxTop counters.
   - Craft common reveal (rarity 0, mut null) → confettiAt count 0.
   - Craft legendary reveal (rarity 4, mut null) → confettiAt >= 1, ring >= 2.
   - Craft golden common (rarity 0, mut 'golden') → confetti >= 1 (tier1 → 22).
   Close each modal after.

   Need to reset counters between.

   Note: openReveal delays Audio calls via time.delayedCall; and RevealModal tweens. Fine.

   Actually careful: RevealModal constructor calls `scene.tweens.add` etc. And `api.state.creatureIncome(c)`. Should be fine.

   Also RevealModal is closable:false; `close()` should still work via Modal.close. Let me confirm Modal has `close()`. In ff-research they use `m.close && m.close()`. I'll use `Modal.open` cleanup: `sc.children.list.filter(...)`. Simpler: call `sc.children.list.filter(o=>o.dim&&o.win&&o.content).forEach(m=>m.close&&m.close())`.

8. Share card test:
   - Set `navigator.share = undefined`? Actually to test the render + fallback path deterministically, stub `navigator.canShare` to return false and stub anchor click, then call `await sc.shareCreature(c, meta)` and check that a download anchor was created. Simpler: test `shareCreatureCard` returns true and that the download path ran. But shareCreature wraps with .then(banner).

   Alternative: test the card rendering directly by importing? Can't.

   Approach: In page.evaluate, monkeypatch `HTMLAnchorElement.prototype.click` to record, and ensure navigator.share/canShare are absent (headless Chrome likely has no navigator.share). Then call `sc.shareCreature(c, {isNew:true, secretName:'Gloop Supreme', found:5, total:72})`. Wait for a moment. Then check the recorded click happened and the download filename matches.

   Also verify the rendered canvas dims: I could call the internal `renderCreatureCard`? Not exposed. But I can capture the blob size via the click record: the anchor href is a blob URL; can't easily read. Alternative: patch `canvas.toBlob`? Overkill.

   Simpler assertion: the anchor click fired with a `.download` attribute ending in '-freak-factory.png', and phrased name. That proves the share path works with meta.

   Actually, to verify the meta is really used (card content), I can hook `HTMLCanvasElement.prototype.getContext` — too invasive.

   Let me also directly verify `renderCreatureCard` output by exposing nothing: I can evaluate the module? No.

   Hmm, I could import the built module in the page context? The dev server serves modules; `await import('/src/systems/share.ts')` from page context would work under Vite! That's a neat trick: `const mod = await import('/src/systems/share.ts')`. Then call `mod.renderCreatureCard(scene, c, meta)` and inspect the canvas via pixel sampling. That's a strong test.

   Let me do that: dynamic import the module in page context. Under Vite dev, `/src/systems/share.ts` is transformed. `import()` in the page returns the module. But the module imports Phaser and game modules — Vite handles. Should work since the page already loaded them. Might be a different module instance (fine).

   Then: `const canvas = mod.renderCreatureCard(sc, {head:'h_blob',body:'b_bean',legs:'l_stubby',mut:'golden'}, {isNew:true, secretName:'Gloop Supreme', found:36, total:72})`; canvas.width===1080, height===1350. Sample a pixel to confirm the accent color present? Could check the border stroke color near edge equals golden css (#ffd84a?). Golden color from MUTATION_BY_ID. Let me just assert canvas dims and that the top-left border pixel is non-background.

   Simpler robust assertions:
   - canvas.width === 1080 && canvas.height === 1350
   - Sampled pixel along the left border (x=30,y=675) is close to the accent (golden). We can compute golden color from MUTATION_BY_ID via the imported data module: `const data = await import('/src/game/data.ts')`.
   
   That's getting complex. Let me keep it moderate: assert dims and that `toDataURL()` length > some threshold (non-blank), plus a specific pixel differs between two accents (golden vs a normal common) to prove the accent changes. Compare pixel at (30, 675).

   Good enough and deterministic.

Let me now also verify `import('/src/systems/share.ts')` returns module with named exports. Yes.

Now, potential problem: dynamic import in page.evaluate with a relative URL — need leading '/'. Vite serves /src/... So `import('/src/systems/share.ts')` works. But in the built/preview it wouldn't. Harnesses run against dev server 5287. Fine.

Let me write the harness now.

Also progressive-disclosure: I need to force the Hud to re-sync. `hud.update` runs each frame; but I'm calling page.evaluate and then sleeping. As long as the game loop runs (it does), syncReveal runs. Good. But the game loop may be throttled? In headless with visible page it runs. Other harnesses rely on it. Good.

One more: after setting `sc.state.d.tutorial = 3`, the Tutorial system might re-show a bubble and the tutorial layer covers screen. That doesn't affect HUD visibility. But Tutorial update uses `this.gs.d.tutorial`. Fine. However setting tutorial to 3 while a bubble is showing may look odd but harmless. Actually `__ff.step(n)` calls `this.tutorial.show()` which re-renders bubble. I'll mutate `d.tutorial` directly and also call `sc.tutorial.show()` to keep consistent; or just mutate. Let me just mutate `sc.state.d.tutorial`.

Hmm, but the Tutorial's `shownStep` caching: not relevant.

Also: the tutorial's hand/bubble might overlap HUD and cause the "belowBelt" check to include tutorial elements? The check only inspects HUD controls (settingsBtn etc.), so fine. But the tutorial bubble at portrait sits near bottom; doesn't matter.

However, for the overlap measurement I should ensure tutorial is done to avoid the bubble interfering with taps. But we only measure positions from the HUD objects. Fine.

Now the reveal tests: the tutorial at step 5 → no bubble. Good.

Also, before reveal tests, close any open modal. After setting tutorial=5, nothing opens.

Wait, in create(), `maybeOpenDaily(newDay)` may open DailyModal on a new day (localStorage cleared → new day). Since we clear localStorage and reload, `dateKey` changes → newDay true → after tutorial? Actually `maybeOpenDaily` gates on `!Modal.anyOpen && this.state.dailyReady()`. On a fresh save, dailyReady() likely true (nothing claimed today). So a DailyModal may open ~700ms after create! That would block HUD interactions and the reveal tests (one-modal rule). In ff-research they do `sc.state.d.tutorial = 5; sc.tutorial.show();` — they don't close daily. Hmm, but ff-research calls `sc.openLab()` which would be blocked by `Modal.anyOpen` if DailyModal is open. Yet ff-research passes... Because `maybeOpenDaily` requires `newDay`. On reload after clearing storage, is it a new day? `dailyRollover()` compares stored last day. On a fresh default save, `defaultDaily()` has some `lastDay`. Let me check defaultDaily → probably `lastDay: ''`. Then rollover sets newDay true. So DailyModal would open.

But wait: `maybeOpenDaily` is called in create() and uses `this.time.delayedCall(700, ...)`. In ff-research, they set tutorial=5 and call openLab at ~1.3s+ after Game active. If DailyModal opened at 700ms, openLab would be blocked. Since ff-research passes (presumably), maybe dailyReady() is false on a fresh save, or the daily modal auto-doesn't open. Hmm, or `state.dailyReady()` requires something.

Let me check `dailyReady` and `dailyRollover` in state.ts to be safe, and defaultDaily.

Actually to be safe in my harness I'll explicitly close all modals before proceeding, right after entering the Game scene. That's robust.

Let me check that `state.dailyReady()`... not needed if I close modals.

But careful: closing the DailyModal is fine.

Also the reveal test uses `openReveal` which creates a modal even if one is open? `openReveal` doesn't check Modal.anyOpen; but I'll close all first.

Let me write the harness now. I'll model structure on ff-research.

Let me define helper in page: 
```js
const closeAll = () => sc.children.list.filter((o) => o.dim && o.win && o.content).forEach((m) => m.close && m.close());
```

Let me now write the file.

For fxTop instrumentation:
```js
const sc = ...;
const counts = { burst:0, confettiAt:0, ring:0, flash:0, puff:0, splat:0 };
const wrap = (name) => { const orig = sc.fxTop[name].bind(sc.fxTop); sc.fxTop[name] = (...a) => { counts[name]++; return orig(...a); }; };
['burst','confettiAt','ring','flash','puff','splat'].forEach(wrap);
window.__cnt = counts;
```
Then reset counts and call openReveal.

But wrapping replaces instance methods; original stored via bind. Works.

Now measure: 
- common/plain: expect counts.confettiAt === 0, counts.ring === 0 (festivity rings 0), counts.burst >= 1.
- legendary/plain: confettiAt === 1, ring === 2, burst >= 1.
- common/golden: confettiAt === 1 (22), ring === 1, burst >= 2 (base burst + golden burst).
- secret: confettiAt===1, ring===3.

Wait, goldmut branch in celebration block: for 'golden' it calls `api.fxTop.burst(...)` extra → burst count for golden = 1 (base) + 1 (golden) = 2. For plain legendary: burst = 1.

I'll assert these.

But hmm — the celebration block runs in RevealModal constructor (synchronously?). Let me check: the block is in the constructor, calling fxTop.burst directly and `scene.time.delayedCall` for rings. So rings fire after delays (140 + i*170 ms). So I need to wait ~600ms after opening to count rings. And confetti/flash are immediate.

The rings use delayedCall: `for (i<fest.rings) delayedCall(140 + i*170, ...)`. For 3 rings: 140, 310, 480 ms. So wait 700ms.

Also `scene.cameras.main.shake` — can't easily count; skip.

Let me structure: open reveal, sleep 800, read counts, close.

I must reset counts before each case.

Now for `openReveal`, the res needs all FuseResult fields. Let me check FuseResult type to fill required fields.

Let me grep state.ts for `interface FuseResult` or `type FuseResult`.

Now let me write the new `ff-discovery` harness.

I left a redundant `reveal` block (step 4 first call). Let me remove the first redundant reveal evaluate to avoid double-opening modals and confusion. Actually the first block runs reveals then closes; the second counts properly. It's wasteful and could cause overlapping timers. Let me remove the first block.

Let me edit the file to delete the first reveal block.

Now there's a problem: the reveal `run()` returns immediately after `openReveal` but rings fire on timers (140/310/480ms). Since I run all 4 sequentially in one evaluate without waiting, the ring counts will be attributed to whichever run happens... actually `reset()` zeroes counts before each run, and `run` returns `sc.fxTop.__cnt` immediately — but rings haven't fired yet at that point. So `common.ring` read immediately = 0 (correct), `legendary.ring` read immediately = 0 (wrong, expected 2), etc. Then delayed rings from previous runs fire during subsequent runs, polluting counts.

I need to await between runs. But page.evaluate with async function works. Let me make the evaluate async and await sleep between runs.

Let me restructure step 4 to an async evaluate that awaits between each run.

Rewrite:

```js
const counts = await page.evaluate(async () => {
  const sc = window.__game.scene.getScene('Game');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const closeAll = () => sc.children.list.filter((o) => o.dim && o.win && o.content).forEach((m) => m.close && m.close());
  const reset = () => { ['burst','confettiAt','ring','flash'].forEach((n) => { sc.fxTop.__cnt[n] = 0; }); };
  const c = (mut) => ({ head:'h_blob', body:'b_bean', legs:'l_stubby', mut });
  const res = (rarity, mut) => ({ creature: c(mut), rarity, isNew:false, isNewSecret:false, newParts:[], bonus:0, featuredMutation:false, featuredRecipe:false, newVariant:false });
  const run = async (rarity, mut) => { closeAll(); await sleep(50); reset(); sc.openReveal(res(rarity, mut)); await sleep(800); return { ...sc.fxTop.__cnt }; };
  const out = {};
  out.common = await run(0, null);
  out.legendary = await run(4, null);
  out.secret = await run(6, null);
  out.golden = await run(0, 'golden');
  closeAll();
  return out;
});
```

Also the instrumentation must be installed first. I installed it in step 3 (`sc.fxTop.__cnt`), which persists on the instance. Good — but I reset only 4 names. Fine.

But careful: the milestone celebration already fired in step 3 and consumed confetti/rings. Reset handles it.

Also step 3's `checkCollectionMilestones` continues running each 0.5s; after claiming c25 in step 3b, pending becomes empty. But wait — with SIX giving 18/72 = 25%, only c25 is reached (and maybe more? 25% exactly). pending = ['c25']. After claim → empty. Good, no further milestone celebrations to pollute step 4. But actually claiming c25 pays out and confettiAt fires in claimCollectionMilestone (line 858: `this.fxTop.confettiAt(...)`) — that adds to counts but I reset for step 4. Good.

Hmm, but there's a subtlety: `claimCollectionMilestone` is called inside the badge evaluate; the confettiAt there increments counts (which at that point we don't read). Then step 4 resets. Fine.

Let me rewrite step 4.

Also remove the intermediate `await sleep(800)` line.

Now let me run the harness. It requires the dev server running (confirmed 200). Run standalone.

Potential issue: `delete navigator.share` — navigator.share may be on Navigator.prototype; delete on instance won't remove it. In headless Chrome, `navigator.share` is typically undefined (Android only). Let's assume undefined. If defined, the fallback might still run because `nav.canShare` also needed. Code: `if (typeof nav.share === 'function' && nav.canShare)`. In headless desktop, navigator.share is undefined → goes to fallback. Good.

But I do `delete navigator.share` which is a no-op; fine. Actually deleting a non-configurable property silently fails in non-strict, or throws in strict. The evaluate function isn't strict by default? Module scripts are strict... page.evaluate wraps in a function - Chrome executes it as non-module? puppeteer wraps in `eval`-like. To be safe, wrap in try/catch (already done).

Also `HTMLAnchorElement.prototype.click` override — assigning may fail if non-writable; it's writable. OK.

Another issue: `sc.shareCreature(...)` calls `shareCreatureCard(this, c, meta).then(...)`. It creates the canvas and blob via `canvas.toBlob` (async), then creates object URL and clicks anchor. Need to wait; I wait 400ms. Should be enough.

But wait: `shareCreature` requires the creature's part textures to exist (`ensurePart`). h_blob/b_bean/l_stubby should exist. Good.

Another concern: the dynamic `import('/src/systems/share.ts')` — under Vite dev this returns a module namespace. `mod.renderCreatureCard` exists. Also `data.MUTATION_BY_ID`. Good.

Potential issue: importing a TS module dynamically from page context — Vite serves `/src/systems/share.ts` with transformation only if requested with proper Accept? Vite dev server transforms any `/src/...ts` request. Yes, it works.

Concern: `renderCreatureCard` uses `scene.textures.get(partKey(id, mut)).getSourceImage()`. If the mutated texture wasn't generated, `ensurePart` generates it. Good.

Now, concern about the `hud.unlocked()` — the `dexReady` I removed from GameScene? No, I moved it to a method and wired it. Good.

Wait — I removed the `dexSeen` usage line but `dexSeen` is still used in openDex and dexReady. Good, no unused.

Let me also double check: HudHandlers now has dexReady; I wired it. And `syncReveal` calls `this.handlers.dexReady()`. Good.

Now run the harness.

One more: the `readVis` includes `unlocked` object — fine.

Also step 1: I set tutorial=0 and familyMut={}. But `hud.unlocked()` uses `collectionCount(d)`. With familyMut={} → 0. dex: tutorial>=3 → false. Good.

But wait: the badging `hud.badge` (upgrades affordance) uses canAffordSomething which requires tutorial>=4. Not relevant.

Also: at tutorial=0, `maybeOpenDaily` may have opened DailyModal earlier which I closed. But `dailyRollover` new day... each device clears storage then reloads once. Fine.

Hmm, actually there's a catch: after `setProgress(0,{})`, the game's current day etc. unaffected.

Let me run it.

Also, potential problem: `sc.state.d.familyMut = {...}` replaces the object; `state.markDirty` not called, but visibility reads directly, fine.

Let me run.

The reveal-ring counts and milestone fx were unreliable due to headless rAF throttling, and the border sample was alpha-blended. Let me rewrite the harness to use synchronous instrumentation.

Concern about `setProgress` calling `sc.hud.update(0,0,'STORM')` — update() also calls `this.handlers.dailyReady()` etc and `boostBtn.setLabel`. Fine.

But careful: `hud.update` sets `eventPill.setVisible(stormLeft>0)`; with stormLeft=0 → hidden. Fine.

Also `hud.update(0,0,...)` → `this.dailyBadge.setVisible(...)`. OK.

Hmm, but calling hud.update manually could interfere with dt-based money easing (dt=0 → shownMoney unchanged). Fine.

Actually I don't even need to call hud.update since syncReveal runs each frame; but with rAF throttling, frames are ~1/s so the read right after setProgress might see stale. Calling it manually guarantees immediate sync. Good.

Now run again.

Wait, one more: `readVis` uses `h.dexBtn` etc. After setProgress(0,{}), syncReveal hides dex → `h.dexBtn.visible=false`. Good.

But hold on: `hud.update` is also called by the game loop; between setProgress and readVis (separate page.evaluate calls) the loop may run update and re-sync — consistent.

Run it.

The card renders correctly now. The fallback test failed because `shareCreature` doesn't return its promise — need to poll for the click.

Let me continue from where the summary left off. The pending tasks are:
1. Run `npm run build`
2. Run existing harnesses standalone in sequence
3. Append Sprint 4 section to `audit/REPORT-PHASE3.md`

Let me first check the state of things. The dev server should be running. Let me run the build and then the harnesses.

Let me start by running the build.

Build passes. Now running the existing harnesses standalone to check for regressions.

Let me verify the dev server is up before running harnesses.

Dev server is up. Running harnesses standalone, in sequence.

ff-discovery green. Now ff-research.

ff-research green. Now ff-landscape.

ff-landscape green. Now ff-collection.

ff-collection flagged a CrazyGames SDK `happytime()` throttle error. Let me inspect the harness and the platform wrapper.

The CrazyGames SDK throttles `happytime()` to once per second and logs an error otherwise — my new milestone celebration can fire it too soon after another. Mirroring the existing `playing` guard for `gameplayStart/Stop`, I'll rate-limit at the SDK boundary.

Now re-running ff-collection.

ff-collection green. Now ff-modals.

One modal problem. Let me see the full output.

No output matched. Let me look at the harness to see how it reports problems. Let me read ff-modals.mjs.

The harness flags: overW, overH, overViewport, shrunk, or close too small. The failing device output shown was desktop1366x768, and it said "1 MODAL PROBLEM(S)". Let me find which modal. I need the full output. Let me run and capture all lines.

Let me run and save to a file, then grep for non-OK.

Actually, I ran it twice and the second run's Select-String returned nothing (exit 0) — odd, maybe because the pattern didn't match "OK" lines and the run was cut. Hmm, the second run exit code 0 means the harness succeeded? No wait — Select-String returns exit 0 regardless. And no lines matched, meaning no line contained PROBLEM/FAIL/OVERFLOW/etc. But the first run said "1 MODAL PROBLEM(S)". This is non-deterministic!

Hmm. Let me re-run capturing full output to see. Let me pipe to a file and read it. Actually I can just run and get more output lines (Last 60).

The failures are mid-tween `scale` samples (SHRUNK / CLOSE-SMALL), and they shift between runs — a headless rAF-throttling timing artifact, not layout. Let me characterize across a few runs.

Run 1 again fails at dex-parts land844x390 with SHRUNK 0.634. So it's consistently the `dex-parts` modal at land844x390? Hmm, run 1 (first ever) failed at desktop1366 (unknown modal), run 2 = 2 problems (reveal land568, dex-parts land844), run 3 = 1 problem (dex-parts land844). 

Wait, the "run 1" here is the first of the 3 new runs. Let me wait for the rest.

Hold on — maybe `dex-parts` consistently fails now because of my DexModal change? No, I changed `collection()` which is the collection tab (tab 0), not parts (tab 2). Hmm, but SHRUNK is a scale artifact...

Actually wait. Let me reconsider. Is it possible that the modal genuinely fails to reach scale 1.0 for dex-parts? Let me look at the measure: it measures `m.win.scale`. If the open tween is interrupted or the modal's `win.scale` is set by a fit calculation... 

Hmm, but on run with desktop1366 all dex tabs showed scale ~1.0. So dex-parts CAN reach 1.0.

Let me wait for the background runs to complete and see.

Actually, let me reconsider the loop timing. The `open` for dex uses `s.openDex()` then `m.tabs.select(tab)`. Then for non-reveal steps, `await sleep(120)`. Then the stabilization loop samples every 120ms up to 30 times (3.6s). The open tween is 320ms.

Under headless, if rAF is throttled to ~4fps (250ms/frame), then: sample at t=0 → scale 0 (or start). t=120 → rAF hasn't fired (frame at 250)? scale still 0. Wait, if two consecutive samples equal → break! So it would break at scale 0 immediately. But we see 0.634, not 0.

Hmm, this suggests some frames do fire. This is messy.

Let me just wait for the 3 runs and then decide. The key question: is this a regression?

Let me think about whether my change could cause dex-parts to be slow. No.

Actually — a thought: maybe the issue is that `Modal.anyOpen` / modal open tween uses `this.scene.tweens.add` which is driven by the game loop. If the game loop is heavily throttled by headless AND the modal scale tween is a "from 0 to target with ease", then partial scale is expected mid-tween.

Given the summary explicitly notes headless rAF throttling makes "the game loop and Phaser timers unreliable to wait on", this ff-modals flakiness is expected and pre-existing. The proper fix is to make the harness robust: force the tween to complete or wait deterministically.

How to force-complete? In the harness, after opening, I could call the scene's tween manager to fast-forward, e.g. `sc.tweens.getTweens().forEach(t => t.seek(t.totalDuration))` — but that's harness-specific.

Or simpler: sample until the scale value stabilizes over a longer period AND require at least, say, 1.5s of waiting. But if rAF is throttled, waiting wall-clock doesn't advance the tween.

Hmm, wait — is rAF actually throttled here, or is the dev server / page just slow due to swiftshader rendering (which is CPU-heavy, making each frame take long)? If each frame takes ~1s due to swiftshader, then a 320ms tween needs 1 frame of delta ≥320ms → completes in 1 frame. So scale should snap to final quickly.

Unless... the tween is not a simple tween but is being reset. Let me actually look at the Modal implementation in widgets.ts to understand `win.scale`.

Let me read widgets.ts Modal class.

Actually, let me look at the specific failing case more carefully by reading widgets.ts Modal open logic.

Let me wait for the 3-run result first, then read widgets.ts.

Let me check status.

While that runs, let me inspect the Modal open tween to understand the scale sampling.

The open tween starts the window at `scale 0.6` and animates to `fitScale()` over 320ms — headless throttling freezes it mid-flight, so the harness's stabilization loop breaks early at scale ≈ 0.63. That's a harness timing artifact. Let me stop the running job and make the harness settle the open tween deterministically.

Now re-run ff-modals. Note: the dev server should hot-reload the platform.ts change too, but that doesn't affect modals. Let me run.

Wait — the dev server needs to pick up the platform.ts change? No, the harness loads the page fresh each time via page.goto, so it gets the latest from Vite. Good.

Let me run ff-modals twice to confirm stability.

Run 1 now passes. Waiting for run 2.

While that finishes, let me read the current report to prepare the Sprint 4 section.

Now let me check the ff-modals run 2 status.

ff-modals passes twice. Now ff-daily.

ff-daily green. Now ff-weekly.

ff-weekly green. Now the big regression harness, ff-verify.

All harnesses green. Running typecheck/build again since I edited `platform.ts` after the first build.

All harnesses pass and typecheck is clean. Let me read the reveal-celebration and share code to describe it accurately in the report.

All green. Now appending the Sprint 4 section to the report.

Cleaning up the temporary log file I created.

Sprint 4 is complete, verified, and documented.

## Sprint 4 — Discovery & growth: done

**Shipped** (all extending existing systems, no parallel data models):

1. **Rare-discovery celebrations** — `festivity(rarity, mut)` in [modals.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/scenes/modals.ts#L148-L158) tiers the reveal: Common is a quiet pop, Legendary/Mythic gets confetti + 2 rings + flash + shake, Secret gets 84 confetti + 3 rings; any mutation bumps a tier and adds its own colour + flourish (golden burst, shadow puff, toxic splat, rainbow confetti).
2. **Improved share cards** — [share.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/systems/share.ts) now takes `ShareMeta` (isNew / secretName / found / total) and paints an accent-tinted FREAKDEX progress bar, rarity chip, SECRET banner and NEW! tag on the 1080×1350 PNG.
3. **Collection-milestone presentation** — `celebrateMilestone()` in [GameScene.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/scenes/GameScene.ts) fires fanfare + happytime + confetti/rings/flash/shake + banner; FREAKDEX header shows `BADGES n / 11`.
4. **CrazyGames first-impression** — progressive HUD disclosure in [Hud.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/scenes/Hud.ts) (new factory shows only money/settings/shop; dex→tutorial 3, daily→5, weekly→3 found, lab→6 found) plus platform lifecycle (`gameplayStop/Start` on tab hide/return).

**Defects found & fixed during verification:**
- `Platform.happytime()` now self-throttles to 1 s ([platform.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/systems/platform.ts#L105-L112)) — the milestone celebration was tripping the SDK's throttle console error.
- `ff-modals.mjs` measured half-open windows (headless rAF throttling froze the open tween); added `__M.settle()` to force the tween to its settled state before measuring.

**Verification (standalone, sequential):** new `preview/ff-discovery.mjs` → ALL PASS; regressions re-run green — `ff-research`, `ff-landscape`, `ff-collection`, `ff-modals` (×2), `ff-daily`, `ff-weekly`, `ff-verify`. `npm run typecheck` + `npm run build` pass.

The Sprint 4 section (with the tier table, disclosure table, and harness evidence) is appended to [REPORT-PHASE3.md](file:///c:/Users/Admin/Desktop/freakfactory/audit/REPORT-PHASE3.md#L405-L521).

Next up is **Sprint 5 — Release QA** (real-device testing, SDK verification, performance audit, regression testing, final screenshots/report). Want me to continue into it?

---

**User**

is the game running so I can test it?

**Assistant**

The user asks if the game is running so they can test it. Let me check the dev server status. Earlier I confirmed http://127.0.0.1:5287/ returned 200. Let me verify it's still up.

Let me check the server.

Yes — the dev server is up and serving. Let me surface the preview URL.

Yes — the game is running. Open it here:

**http://127.0.0.1:5287/**

It's the live Vite dev server (hot-reloads as files change), so everything from Sprint 4 is already in it. A few things worth trying:

- **First-impression HUD** — clear `localStorage` (or use a private window) and start fresh: you should see only money + settings + shop. FREAKDEX appears after the 3rd tutorial step, DAILY after the tutorial completes, WEEKLY after 3 discoveries, LAB after 6.
- **Rare reveals** — fuse a Golden/mutated freak to see the tiered celebration (mutation-coloured fx + signature flourish).
- **Collection milestone** — reach 25% collection for the banner + confetti, then check the FREAKDEX COLLECTION tab's `BADGES n / 11`.
- **Share card** — tap share on a reveal or in the FREAK FILE detail view.

Note it's a dev build on this machine only. Sprint 5 (release QA — real-device testing, SDK verification, performance audit) is still pending whenever you want me to start it.

---

**User**

fix the 2x cash button beacuse its blocking the conveyor

**Assistant**

Let me look at the HUD layout to see how the boost button is positioned.

Let me check how the belt is drawn and the landscape layout geometry.

The belt frame top sits at `beltY - 14` (236 in landscape) and parts rise well above it — the boost's second-row placement (bottom ≈ 233) lands right in that band. Let me check the belt's left extent to see whether the lab button (also second row) is affected.

The belt spans the full width (`new Belt(this, this.state, this.fx, 0, width, beltY)`) and its frame top is `beltY - 14`, so the landscape boost's second-row placement (bottom ≈233, frame top 236) lands right in the conveyor/part band. I'll move the landscape boost into the empty gap of the top bar between the money panel and the control cluster, clamped to the space available.

Now typecheck and verify with the landscape + discovery harnesses.

ff-landscape green. Let me confirm the smallest landscape boost size and re-run ff-discovery.

The boost is now clamped (230→250 logical) on the top row in landscape. Re-running ff-discovery to confirm the fully-unlocked HUD still has no overlaps.

Fixed. The landscape **2x CASH** button no longer sits on that protruding second row over the belt — it now lives in the empty gap of the top bar between the money panel and the control cluster, clear of the conveyor.

What changed in [Hud.ts](file:///c:/Users/Admin/Desktop/freakfactory/src/scenes/Hud.ts#L139-L164):
- Landscape boost is placed on the **top row** (`boostY = y`) at `slotL = mx + mw + 16` (right after the money panel).
- Its width is clamped to `min(250, weeklyLeft - 16 - slotL)` so it can't reach the weekly hub even on the smallest landscape phones.

Verified:
- `ff-landscape` (9 viewports) → **ALL PASS**; boost now `250×122` on desktop, `230×156` on the tightest 568×320, every control above `beltY=250`, no overlaps.
- `ff-discovery` → **PASS** (fully-unlocked HUD still overlap-free).
- `npm run typecheck` clean.

The dev server hot-reloads, so refresh **http://127.0.0.1:5287/** to see it.

One related note: the **RESEARCH LAB** button also uses that same landscape second row (far left, near the belt spawner). It wasn't in your screenshot (lab unlocks at 6 discoveries), but if it also bothers you once it appears, I can move it up too — just say the word.

---

**User**

in the tutorial the button blocks the text, also there is text storm it blocks the conveyor, also fix the freak file and freakdex it looks extremly bad, also in the weekly contracts in orders its blocked by some big buttons with circles

**Assistant**

Let me look at the relevant code for each issue.

Now I understand the tutorial layout problem. The bubble is 760 wide (landscape) and the SKIP button is placed at `bw/2 - 110 = 380-110 = 270`, `-bh/2 + 52`. The text is at x=40 (origin left) with `wrap: bw - 220 = 540`. So the text spans from x=40 to x=40+540=580. The bubble is 760 wide, spanning -380..380. So the text right edge at 580 > 380! Wait, text origin is default (0.5, 0.5) for txt? Let me check `txt`.

Actually, `txt(scene, x, y, ...)` — need to check the origin. Let me check theme.ts txt signature.

But the screenshot shows the SKIP button overlapping the text. The text is centered-ish and the SKIP is top-right of the bubble, overlapping lines of text.

Let me look at the bubble: bh = 300 (landscape, with button) or 210 (no button). For step 1 (no button), bh=210. bubble spans y -105..105. Text at y=0 (since def.button undefined) with wrap 540. SKIP at y = -105+52 = -53. The SKIP button is 180x64, so spans -53±32 = -85..-21 vertically. And text lines... text is centered at y=0, multi-line (3 lines), so spans roughly -60..60. So SKIP (top area -85..-21) overlaps the text's top lines if the text extends to the right where SKIP is.

SKIP x = 270, spans 180..360 (180 wide → 270±90 = 180..360). Text: it's wrapped at 540 px width but where is it anchored? If txt default origin is (0.5, 0.5), then text centered at x=40 → spans 40-270..40+270 = -230..310. So text right edge 310, SKIP left edge 180 → overlap!

Yes, that's the bug. The SKIP button (top-right) overlaps the wrapped text because the text isn't told to avoid the SKIP area.

Also the portrait case: bw=960, text wrap = 960-220 = 740, at x=40, centered → spans -330..410. SKIP at bw/2-140 = 480-140=340, 240 wide → 220..460. Overlap again (text right 410 > 180).

So the fix: reserve space for the SKIP button — either reduce the text wrap width, or shift the text left, or move SKIP to a corner that doesn't overlap, or reduce the text wrap.

Actually the cleanest: make the text wrap narrower so it doesn't reach under the SKIP button, AND/OR move the SKIP button so it doesn't overlap the text block. But the text block is vertically centered and the SKIP is top-right; a 3-line text at center spans the whole height. So reducing wrap width is the reliable fix: text should be constrained to `bw - 220` but ALSO not extend under the SKIP button's horizontal region for the top lines.

Hmm. Alternatively, position the SKIP button in the top-right corner but make the text block narrower overall and left-aligned to the mascot side. Actually the text is at x=40 center, wrap 540 → spans -230..310. The bubble is 760 wide → -380..380. The mascot is at x=-bw/2+80 = -300. So the text should probably be to the right of the mascot. The mascot is 0.36 scale, maybe ~130px wide? So mascot spans -300±65 = -365..-235. Text starts... if text is centered at 40 spanning -230..310, it starts right after the mascot. OK.

For the SKIP button to not overlap, the text's top-right region should be clear. Options:
1. Move SKIP to the top-right corner and reduce text wrap so text stays left of the SKIP's left edge, but then the first line would be narrower — awkward for a centered block.
2. Move the text block DOWN a bit and put SKIP at the very top.
3. Make the bubble taller so there's a top strip reserved for SKIP, and push the text below it.

Looking at the screenshots, the intended design seems to be: SKIP button in the top-right of the bubble, and the text should be below/left of it. In screenshot 1, the text "Tap parts on the conveyor to catch them. You need a HEAD, a BODY and some LEGS." wraps into 3 lines and the SKIP overlaps the first two lines' right portion ("to catch them" is under SKIP).

So the text should not extend under the SKIP. 

The most robust fix: increase the text's top offset and reduce its width so it fits in the area left/below the SKIP. Let me think about a clean layout:

Bubble layout (landscape, no-button step 1):
- bubble 760x210.
- mascot at left.
- SKIP top-right: center (270, -53), size 180x64 → occupies x 180..360, y -85..-21.
- Text should occupy x from -230 to ~170 (left of SKIP's left edge 180) for the top region, and can be wider below y=-21.

That's complex. Simpler: just make the text wrap narrower and shift it so it never reaches x=180. E.g., wrap = 360 (so centered at 40 → spans -140..220)... still hits 180.

Hmm. Alternatively, move the SKIP button to the bottom-right OR top-right but OUTSIDE the text area by placing it in the corner and giving the text a top margin and a narrower wrap.

Actually, maybe the simplest robust redesign: place the SKIP button at the TOP-RIGHT corner of the bubble and make the text block sit in the region below it, with `wrap` = bw - 220 and `y` offset downward by ~30-40px, AND cap the text origin so it doesn't overlap. But the text is vertically centered; with 3 lines it spans the middle.

Hmm, let me reconsider. Actually maybe better: move the SKIP button OUT of the bubble's text flow — e.g., to the bubble's top-right *corner overlap* but the text is left-aligned with a wrap that ends before the SKIP. Let me set text origin to (0, 0.5) (left-aligned) at x = -bw/2 + 150 (right of mascot), wrap = bw - 150 - 200 (reserve right side for SKIP). Hmm.

Let me look at how txt works and its default origin/align.

Let me read theme.ts txt.

Actually, let me reconsider the whole thing. The cleanest minimal fix that guarantees no overlap:

Compute the text width so that its bounding box never intersects the SKIP button. Since the SKIP is top-right, and the text is a block, the simplest is:
- Reserve the top strip: move the text down so its top is below the SKIP's bottom, then the SKIP can't overlap horizontally-agnostic.
  - SKIP bottom = -bh/2 + 52 + 32 = -105+84 = -21 (landscape). So text top must be ≥ -21. Text block height for 3 lines at size 30 with lineSpacing 6 ≈ 3*36 = 108 → if centered, spans ±54. To have top ≥ -21, center must be ≥ -21+54 = 33. Hmm, so shift text down by ~33px.
  - But then text bottom = 33+54 = 87, and bubble bottom = 105. OK fits.
  - In portrait, SKIP bottom = -bh/2 + 66 + 42 = -165+108 = -57 (bh=330 with button) hmm. For no-button step portrait bh=240 → -120+108 = -12. Text size 38, 3 lines ≈ 3*44=132 → ±66. center must be ≥ -12+66 = 54. Repeat: shift down.

This is getting fiddly and fragile because text length varies.

Better approach: **Make the SKIP button sit in the top-right but shrink the text wrap and left-align the text so it never reaches the SKIP.** Hmm.

Actually, you know what — the real cleanest fix: **move the SKIP button to the top-right corner of the bubble, and reduce the text wrap width so the text block's right edge is left of the SKIP's left edge.** Since the text is centered at x=40, to keep right edge < 180, wrap must be < 2*(180-40) = 280. That's too narrow (text would be 5 lines).

So left-align. Let me check: does `txt` accept an `align`? It passes `align` in options. And origin? Let me read theme.ts.

Let me read theme.ts txt.

Also I need to address the other 3 issues. Let me gather all the info first. Let me read theme.ts (txt), and modals.ts relevant sections (DexModal collection, CollectionDetailModal "freak file", WeeklyModal orders).

Let me read theme.ts and the widgets Button, then modals sections.

Let me read theme.ts.

Let me look at the banner system and the modals that "look bad" (freak file, FREAKDEX, weekly orders).

I'll investigate the four issues. Let me read the relevant files.

Now let me analyze the issues:

**Issue (b): STORM pill blocks conveyor (in landscape).**

In landscape: `ex = mx + 160 = 250 + 160 = 410`, `ey = 176`, `pillW = 280`, so pill spans x from 410-140=270 to 410+140=550, y from 176-35=141 to 176+35=211. Belt frame top = beltY - 14 = 250 - 14 = 236. So pill bottom 211 < 236. But the spawner art rises to y-166 = 84, and parts fly at y-150=100. Hmm. But in the screenshot, the STORM pill overlaps the conveyor content: the pill at y≈138 covers the part above the belt (a blue creature). Actually the parts on the belt sit at the belt surface y=250 with the art rising above. Also spawner is at x0+120 = 120 in landscape... x0=0, so spawner at x=120. The pill at x=270-550. The blue creature at x~450 in screenshot, y~180. That's a belt part that is above the belt.

Wait, actually look at screenshot 5: "STORM 4s" pill at left, and behind it there's a blue creature (body part) at ~x=450,y=180. So the pill covers a belt part.

Hmm, but is the pill really "blocking the conveyor"? The user says "there is text storm it blocks the conveyor". So the STORM pill overlaps the belt/parts. 

The belt's spawner rises to y-166 = 84 in landscape, and the belt frame top is 236. The pill at y 141-211 is in the region between, which is where flying parts are. So to keep it clear we should move the storm indicator somewhere that doesn't overlap the belt band.

Options: Move the pill to the top bar area, or make it smaller/positioned higher. Actually in landscape the top row occupies y from 10 to y+bh/2. For desktop 1366x768, bh=122, y=max(68, 71)=71, so top row from 10 to 132. The pill at ey=176 is below. Between 132 and 236 there's a gap that's ~104 tall. Pill height 70 → fits if centered at ~184. That's what it is (ey=176, spans 141-211). Tight but within the gap. 

But parts fly at y-150=100 to belt. So parts pass through y 100..250. So any pill in that band overlaps parts. Hmm.

The real fix: put the storm indicator ON the belt or somewhere it reads as an "event" without covering the belt. Actually maybe better: move the storm pill to the top-left corner, above the money panel? No, money panel is there.

Alternative: make the pill smaller and place it at top, overlapping nothing important — e.g., top-center of the screen where there's only background. In landscape, top center is empty background (the "parts" area is on the left near spawner). Actually the top row has money panel, boost button (slotL), daily goals, then control cluster. Between the money panel and boost/daily there might be a gap.

Hmm, let me reconsider. The user complaint is that the STORM pill blocks the conveyor. The simplest robust fix: reposition the storm pill so it sits within the top bar band (y ≤ ~132) rather than the belt band. In landscape, put it right under the money panel? That would be at y around 120-150 which still touches belt band top... no.

Actually wait — belt frame top is 236 but the belt visual "surface"/contents visible above. Let me reconsider: In screenshot 5 the belt (dark strip) is at y≈230-320. The "STORM" pill spans y≈105-172. The blue creature at y≈180 is above the belt (a part in flight / sitting on spawner?). Hmm, at x≈450. That's mid-belt. Parts spawn at left and move right. A part on the belt sits with its base at y=250, and these are ~120px tall, so top ~130. So parts on the belt occupy y 130..250. The pill spans 105-172 → overlaps.

So to not overlap parts, the pill must be above y=130 in landscape. But the money panel is at y 10-106 (mx=250, width 400 → x 250-650; pill at x 270-550 is right under money panel!). So the pill would collide with the money panel.

Hmm. So maybe better: move the storm pill to a different x. In landscape, the control cluster is on the right. The left side has the money panel. The center has boost + daily. 

Idea: Put the storm pill as a vertical/small badge attached to the belt itself, or at the far right-bottom? Or make it a thin banner across the top of the belt?

Alternative approach: Instead of a floating pill, show storm as a tinted overlay/badge near the top-center, e.g., at the very top center between money panel and daily button. In desktop 1366: money panel ends at 650, boost slotL = mx+mw+16 = 666, bw = min(250, weeklyLeft-16-slotL). weeklyBtn.x: let's compute. width=1366, rb=max(122,minBox). cssScale @1366x768 = ? The device is 1366x768, logical 1920x1080, so scale = min(1366/1920,768/1080)=min(0.711,0.711)=0.711. cssTarget(scene,46) → 46/0.711 ≈ 64.7 → probably ~65? Then rb=max(122,65)=122. So rstep=138. x starts 1366-20=1346. settings at 1346-61=1285. x=1208. dex at 1147. x=1070. upgrades at 1009. x=932. weekly (landscape): after daily? Wait order in landscape:

- settings x0=width-20=1346, center 1346-61=1285
- x -= 138 → 1208; dex center 1147
- x -= 138 → 1070; upgrades center 1009
- portrait? no.
- daily: dailyW=300, dailyX = x - 150 = 1070-150=920; dailyY=y=71. add. Then if !portrait x -= 316 → 754.
- weekly: center = 754-61=693. x=616.
- lab: portrait? no → labX = mx-24-rb/2 = 250-24-61=165, labY=172.
- boost: slotL=666, bw=max(180,min(250, weeklyBtn.x(693) - 61 - 16 - 666 = 693-677=-... wait 693-61=632; 632-16-666 = -50 → min(250,-50) = -50 → max(180,-50)=180)). So bw=180, boostX=666+90=756, boostY=71. Spans 666-846.

But daily button spans 770-1070. boost spans 666-846 → overlap with daily (770-846)! Hmm at desktop. Wait, but the screenshot shows boost ("2x CASH") between money panel and DAILY GOALS, no overlap. Let me recompute: In screenshot 5 (1366 wide? the image is 1600x856... hmm actual device maybe 1600x900). Anyway.

Actually this is getting complicated. Let me step back.

The key: the storm pill in landscape at (mx+160, 176) = (410,176). This is below the money panel (which is at mx=250..650, y 10..106/96). Pill center y=176. Money panel bottom = 10+96=106. Gap 106..236 (belt top). Pill 141..211. It's in the gap, but parts fly through.

Hmm so "blocks the conveyor" — parts travel above the belt. The pill is at y 141-211, parts occupy up to 250 with tops ~130. Overlap.

So the cleanest: move the pill higher so its bottom ≤ ~132 (below the top-row buttons) — but money panel is 106 tall + gap. Actually pill height 70; if we set ey = 140, spans 105-175 — still overlaps.

Hmm, we can't fit a 70-tall pill above the belt without overlapping either the money panel or the belt contents.

New idea: Reduce the storm indicator to a compact badge that sits in the top-left corner over the "PARTS" label area, or integrate into the money panel. Or, better: place it at the **right side above the recycle/control cluster**? 

Actually, simplest and cleanest: show the storm as a **banner across the top of the belt** — i.e., a thin strip at the very top edge of the screen? No.

Let me reconsider the actual visual. The belt content that matters is parts sitting on the belt (y 130-250 near the belt) and the spawner on the left. The pill overlapping a part in flight is arguably fine but user complained.

Perhaps the better fix: move the storm pill to sit **on top of the belt itself**, centered, where it reads like an event but... no, that blocks parts more.

Hmm, alternatively reduce the pill and put it in the gap between the top row and the belt only for the *spawner region* being empty. Actually the left part x<250 is where spawner is (x0+120=120) — spawner rises to y-166=84. So top-left corner near x 120 is occupied by spawner up to y=84.

OK here's a cleaner idea: In landscape, render the storm pill as a compact horizontal badge anchored at the **top-center**, at y = 20 (in the top row band, vertically centered with the round buttons), and center x somewhere between money panel and the controls. But boost button & daily occupy the middle.

Hmm, what about placing it just below the money panel but making it short (height ~54) and center y = 106+27 = 133 → spans 106..160. Belt contents top ~130. Overlap again by 30px.

This is fundamentally: there's not enough vertical room between the top bar and the belt.

Alternative: Move the storm pill INTO the top bar, replacing/next to money panel: e.g., to the left of the money panel? mx=250, so x<250 region is where lab button is (labX=165) in landscape. Hmm.

OK, let me reconsider whether the pill actually needs a panel. Maybe show the storm as a **small circular countdown badge** attached to the belt's left spawner area — like a floating "STORM 4s" chip at the top-left corner (x ~120, y ~40) overlapping the "PARTS" label region. In the screenshot, top-left has "PARTS" sign at x~100,y~15. Below it the spawner mouth. Hmm.

Actually, let me look again: In landscape the money panel starts at x=250. So x 0..250 top-left is available except "PARTS" label + spawner (spawner at x=120 rises to y=84). The corner x 0..60, y 0..60 is free-ish.

Hmm, I think the intended, simplest fix: **the storm pill should appear at the top, overlapping only background**, e.g., centered horizontally at the screen top in the gap. Let me check the screenshot again: In screenshot 5, there's a big empty background region in the upper middle-left (between the money panel region and the belt). Actually the area x 0..250 (left of money panel) top is mostly background except PARTS sign.

Wait, the screenshot's money panel is at x~210..560 (device 1600 wide → logical 1920, scale 0.833). Hmm the device might be 1600x900. Let's not over-fit.

Let me just choose: put storm pill at top-left, x = 140 (logical), y = 60? But PARTS label is at top-left corner (x~... in screenshot "PARTS" is at x~100/1600 → logical ~120, y~10). Hmm.

Alternatively move it to bottom? The bottom has the lab/pods. No.

Hmm, maybe the cleanest is: **don't move it far — move it up so it hugs the top bar, and shrink it**, and also **shift it right** so it's over the belt's middle where... no, belt middle has parts.

Let me reconsider: maybe the real problem is that in landscape, the storm pill at x=410 collides with the daily goals button? No.

Actually — wait. Re-read the screenshot: the storm pill is at x≈300 (logical ~360), y≈135. The money panel bottom is y≈115 (logical ~138). Hmm the pill is below the money panel and above the belt. Parts: there's a golden blob (body?) at x≈200 y≈150 partially behind the pill? And a blue creature at x≈450 y≈175. So the pill covers parts.

Perhaps we should place the storm pill so it appears **over the top bar's left gap** (left of money panel, x 0..250), which in landscape is fairly empty (just background + PARTS sign at very top). If we put pill centered at x=125, y=176, width ~230: spans x 10..240, y 141..211. The spawner at x=120 rises to y=84 — wait spawner origin is (0.5, 240/300) at (120, 250-112=138), scale 0.82. The spawner art is 300 tall * 0.82 = 246, origin at 240/300 → so top of art at 138 - 240*0.82 = 138-197 = -59?? That can't be. Hmm, `setOrigin(0.5, 240/300)` means the origin point is at 80% down the texture. So the texture extends above: from y=138, the top is 138 - 0.8*textureHeight*scale. If texture height H, top = 138 - 0.8*H*0.82. For H=300 → 138-197=-59 (off-screen top). That seems wrong... Actually maybe the spawner texture is like 300x300 with content in lower portion. The summary said "spawner art rises to ~y-166" i.e., 250-166=84. OK so spawner visual top ~84, at x around 120, width maybe ~180 (0.82*220). So spawner occupies x 30..210, y 84..250 area (a funnel shape). So the left region is occupied by the spawner.

So there's NO free space above the belt in the left region either.

Hmm. So maybe the storm pill genuinely cannot sit above the belt without overlapping something. 

Reconsider: maybe the fix is to make the storm pill sit **on the belt but styled as an overlay banner at the top of the play area**, OR simply move it to the **bottom** near the FUSION LAB/left edge? No.

New approach: Make the STORM indicator part of the **money panel area** — e.g., a compact chip that appears directly beneath the money panel's income line, or as a second line. Actually the money panel has income text at y=84-92. Below the panel (y 106+) there's the gap.

Alternatively, put the storm chip at the **top-center of the screen**, where in landscape the area between daily button and... hmm.

Wait — let me look at screenshot 5 more carefully. Top row buttons: [coin $10.5K panel] [2x CASH pink] [DAILY GOALS orange] [wrench] [dex] [gear]. So the top row is: money(210-560), boost(570-770? pink), daily(950-1230 orange), wrench(~1290), dex(~1400), gear(~1520). There's a gap between boost (ends ~770) and daily (starts ~950). In that gap, nothing. And below the boost button (x 570-770, y below 115) there's empty space down to belt ~230. So a storm chip at x≈670, y≈150 would be in a region... but parts fly there too.

Honestly, parts fly across the entire belt width above the belt. So ANY element in y 84..236 will overlap some part at some time.

Therefore the right fix is probably to **stop parts from being drawn above a certain line**, or **accept the pill overlapping and instead move it to the very top strip (y < 84)**. Is there a y<84 free region? The top row buttons occupy y 10..132 (height 122 centered at 71). So y<84 overlaps top buttons for x in the control cluster, but for x in the gaps there's background.

Given the constraint, maybe the best UX: put the STORM pill at the **top-center**, in the gap between boost and daily buttons (x ≈ 860 logical), at y ≈ 60 (same row as top buttons). At 1366 desktop the gap between boost(ends 846) and daily(starts 770)... they overlap, so no gap. Hmm.

OK let me reconsider the whole thing differently: maybe just **shrink the pill to a small chip (height ~52) and move it to y = 170** but also the belt contents... ugh.

Let me actually reconsider the problem statement: "there is text storm it blocks the conveyor". Perhaps the issue is simply that in landscape the pill is at y=176 which visually sits ON the belt's upper area (the belt "frame" including the decorative top border), i.e., overlapping the belt graphic. And the fix expected is to move it up into the top-bar band.

Given my analysis that fully avoiding parts is impossible, maybe the acceptable fix is to move the storm pill to y ≈ 150→ no.

Hmm, wait. Let me reconsider: maybe in landscape the belt is at beltY=250 but the *visual* dark belt strip in screenshot is lower (y 230-320) and above it (y<230) is just background wall. Parts sit with their bottoms at the belt surface. Actually looking at screenshot 5, the parts (orange legs, golden body, blue creature) sit ABOVE the belt line — the belt strip is the dark horizontal band at y≈230-320, and the parts appear to float above it at y≈130-230. So the parts ARE above the belt visually. And the spawner/funnel at left.

Hmm OK.

Let me look at what "storm" looks like in portrait (the pill at ey=196, x = center of gap). Portrait belt at 330. Top rows: y=rb/2+10 and dailyY = y+bh+12. rb=132..148. For portrait, second row at y ≈ 138+... let's say rb=148, y=84, dailyY=84+148+12=244. labY=dailyY=244. So second row centered at 244, spanning 170..318 — that's very close to belt top 316! And pill at ey=196, pill spans 161..231, x centered in gap between gapStart and labX-rb/2. Hmm in portrait this pill might also overlap. But user complaint is landscape presumably (screenshot is landscape).

Given the difficulty, maybe the pragmatic fix: move the storm pill to the **top-right?** no.

Let me look at how the pill is used and whether it could be shown as a **vertical badge on the far left edge** overlapping the "PARTS" sign region — i.e., at x=110, y=170? That's the spawner region.

Alternatively, show storm as a **full-width thin banner just above the belt**, i.e., a 40-tall strip at y = beltY - 210? no.

Hmm, let me reconsider. What if we put the storm indicator at the **top-center of the screen, overlapping the belt but styled semi-transparent and small**, no.

I think I'm overcomplicating. Let me look at the actual Hud more and check the landscape layout in the harness (ff-landscape) which asserts no overlaps — it apparently had assertions about the belt. Let me check ff-landscape.mjs to see what "clear of belt" means, and see if the pill is included.

Actually, the summary says ff-landscape asserts "all above beltY=250, no overlaps". Let me read the harness to understand the convention for "not blocking the conveyor".

Let me read ff-landscape.mjs and modals.ts.

Actually first, let me reconsider: perhaps the simplest correct fix for the storm pill in landscape is to move it to the **left, above the belt but below the "PARTS" label**, i.e., near the far-left where the spawner is — no.

Hmm, what about placing it at the very top-left corner over the "PARTS" sign? In landscape, is there a PARTS sign? Yes in screenshot top-left "PARTS" at x~100. That's at y~15. So top-left corner y 0..40 has the PARTS label.

OK, alternative: **move the storm pill to overlap the money panel's lower-left**, i.e., beneath the coin, at x=mx+160? That's exactly current.

Hmm.

Let me just look at the harnesses to understand expected invariants, and modals.ts. Then decide.

Actually, maybe the better fix: In landscape, the top bar spans the full width with controls only on the right portion (from x≈250 to 1920). The money panel occupies 250-650. So actually there's a lot of the top bar... no, boost + daily fill 666-1070, controls 1094-1920. So from 0-250 (left edge) is free at top (except PARTS sign). 

So: put the storm pill at **x = 150, y = 60** (top-left corner, overlapping/replacing the PARTS sign area)? The PARTS sign is at x 100 y 15... conflict.

Alternatively put it at **x = 130, y = 60** but the PARTS sign... Let me check where PARTS sign is drawn. Probably in GameScene at top-left. Let me grep.

Hmm, this is a lot. Let me just be decisive with a robust solution:

**Solution for storm pill (landscape):** Move it to the right side of the belt? No.

**Better solution:** Keep the pill but position it so it clearly sits in the top bar row, vertically aligned with the top-row buttons (y = y_toprow), placed in the free gap on the far left of the top bar (x from 0 to mx=250). Center x = 128, width 230 → spans 13..243. Height ~70 centered at y=71 → 36..106. That overlaps the PARTS sign at top-left (x~60-150, y 0-40). Hmm.

What if we place it just below the PARTS sign, at y ≈ 110? spans 75..145. That's in the belt-wall background. Parts don't go that far left (spawner at x 30..210 though). Ugh, spawner.

OK you know what — the spawner only rises to y=84 at x~120. A pill at x 13..243, y 75..145 would overlap spawner top.

I'll take yet another approach: **Reduce part fly height / or just move pill to the far right above the recycle bin**? The right side has the control cluster (round buttons) at top and the RECYCLE bin at right end of belt (x1-96). Between them, at x ~1400-1700, y 130-230 is background (in screenshot, the recycle bin is at far right y~200-320, and to its left is empty wall). Actually in screenshot 5, right side above belt: the wrench/dex/gear buttons at top, then empty purple wall, then RECYCLE bin. So x 1050-1750, y 140-230 appears free of parts? No — parts travel the whole belt including the right side, but there are none shown in that region in this screenshot. Parts do travel full width though.

I think the honest answer: parts traverse the entire belt, so overlapping is inherent. But the *visual* issue is the pill sits right where parts commonly are. 

Let me reconsider — maybe the belt doesn't span full width for parts? "parts spawn above at y-150 and drop to the belt". Parts move left→right across x0..x1. So yes full width.

Given all this, I think the intended fix might be simpler than I think: the storm pill should be placed **higher**, overlapping the top-bar area but positioned in a gap. Let me just check: in landscape, can we place the pill at the top-center (x = width/2 = 960, y = 60)? The daily button spans 770..1070 at y 10..132. Conflict.

Hmm at desktop 1366 the daily is at 770-1070. And controls 1094+. So the only top-bar free gap is x<250.

Given PARTS sign, maybe move the PARTS sign? Too invasive.

You know, maybe the simplest robust approach: **Make the storm indicator not a floating pill over the play area, but a small chip anchored at the top-left INSIDE the money panel region** — e.g., append "+STORM" text to the income line, or show a storm chip just to the left of the money panel at y aligned with the panel center, x ≈ 125, y = panel center (58). That would overlap PARTS sign.

Alternatively: put the storm chip at the **bottom-left corner of the screen**? In landscape the bottom-left is the FUSION LAB panel area — occupied.

Hmm hmm.

Let me actually read GameScene for the PARTS sign and the belt y, and the harness, to make an informed decision. Let me read ff-landscape.mjs and modals.ts now, plus grep PARTS in GameScene.

Let me batch reads.

Actually modals.ts is large. Let me read it (it's the key for issues c & d).

Let me do: Read modals.ts, Read preview/ff-landscape.mjs, Grep PARTS in src.

Given modals.ts might be big, read it fully.

Let me go.

The harness checks controls above beltY=250 (belt top? it uses `belt.y` which is beltY=250, not beltY-14). It only checks HUD buttons, not the storm pill.

Now let me read modals.ts in chunks. Let me first grep for the relevant class names and line numbers.

Let me read the relevant sections. I need the DexModal (613-933), CollectionDetailModal (933-984), and WeeklyModal ORDERS tab (1474-1720ish). Let me read chunks.

Let me read 600-1000.

Now let me read the WeeklyModal section (1444-1780) to find the ORDERS tab and the "big buttons with circles".

Now I understand the weekly ORDERS tab. Let's diagnose issue (d): "in the weekly contracts in orders its blocked by some big buttons with circles".

In `orderCard`, the card is:
- `customerFace(scene, x + 100, y + ch/2, ...)` — draws a face with circles at the left of card.
- Button at `x + cw - 170, y + ch/2`.

In portrait: cw=920, w=1000 (modal width). x0 = (1000-920)/2 = 40. Button at x + cw - 170 = 40 + 920 - 170 = 790, width 300 → spans 640..940. Card spans x=40..960. So button in card, fine.

Hmm "blocked by some big buttons with circles" — maybe the issue is `customerFace`? It draws circles (the customer avatar). 4 orders stacked vertically: ch=300, gap=16, y0=216 → cards at y 216, 532, 848, 1164. Modal h=1640. But wait, for portrait the content area... The modal content is clipped? Let me check the Modal class to see if content has a mask. Actually "blocked by some big buttons with circles" - hmm.

Wait — maybe the user is in landscape? The screenshot wasn't provided for that. Let me think about which device. The user's screenshots 1-4 look like portrait-ish? No, they're landscape (wide). Screenshot 5 also landscape. Hmm but screenshots 1-4 show a wide layout with FUSION LAB left, DISPLAY PODS right — that's the landscape layout. And screenshot 5 too. So the user is testing in landscape (desktop browser window, maybe 1600x900).

Wait, screenshot 5 is clearly landscape (~1600x856). And screenshots 1-4 are also landscape but at a different scale (1615x856 etc.). So user is on desktop/landscape.

So the FREAKDEX/FREAK FILE and ORDERS issues are likely in **landscape** layout.

In landscape, WeeklyModal: w=1480, h=900. ordersTab portrait=false: cw=1320, ch=182, gap=16, x0=(1480-1320)/2=80, y0=196. So 4 cards at y 196, 394, 592, 790. Each card 182 tall. Content area of modal: need to check where content starts. The modal h=900, title at top. Content might start around y=... The last card at y=790..972 — but modal height is 900! So the 4th card overflows the modal bottom by 72px. And also, is there a mask clipping? If content is masked to the modal, the bottom of card 4 is clipped.

Hmm, "blocked by some big buttons with circles" — the big buttons = the SERVE buttons (300x108) with icon (circle?). The icon 'icon:sell' maybe. Hmm "circles" could be the customer face circles.

Wait, re-reading: "in the weekly contracts in orders its blocked by some big buttons with circles". Maybe in the ORDERS tab, there are big buttons that have circles on them (like the badge circles?) blocking the content. 

Hmm, in landscape, the order card: button at x + cw - 170 = 80+1320-170 = 1230, spans 1080..1380. Card spans 80..1400. So button is inside. The customer face at x+100=180 (left). orderText at tx=x+190=270 wrap cw-500=820 → 270..1090. Button starts at 1080 → slight overlap (1090 > 1080)! The order text wraps to width 820 from 270, so it can reach 1090, overlapping the button left edge at 1080 by 10px. Minor.

Hmm, but "big buttons with circles" blocking — maybe it's the tab bar's badges? Tabs with circles? The `Tabs` component may draw badges as circles.

Actually wait — maybe the issue is the modal tabs (CONTRACTS/ORDERS/SPECIMEN) with badge circles, and the ORDERS content starts at y0=196 which is right under the tabs at y=100... Let me check Tabs: `new Tabs(scene, w/2, 100, [...], 940, ...)`. So tabs at y=100. Content at y0=196. That's fine.

Hmm. Let me reconsider: "blocked by some big buttons with circles". Perhaps in the ORDERS tab the content list has 4 cards but the modal is only 900 tall in landscape, so only ~3.5 cards fit and the rest is off-modal. But that's not "buttons with circles".

Alternatively maybe the user means: the big SERVE buttons (green, with a circular icon) are so big they cover the order text. In landscape, the SERVE button is 300x108 at the right; the order text (orderText) at y+126 with wrap 820 starting x=270. The button center x=1230, so left edge 1080. Text can extend to 270+820=1090 → 10px overlap. Also the "IN PROGRESS" status text at tx, y+160 — no wrap, so it could be long.

Hmm, "big buttons with circles" - the serve button has an icon on the left which is a circle (icon:sell might be a circular money icon). And they're big (300x108). And there are 4 of them stacked, and maybe their sub text (money) is big.

Honestly I think the strongest interpretation: In the ORDERS tab, the 4 SERVE buttons (big, circular-icon) are positioned such that they overlap/block the order text. Let me actually render it to see. But I can use the harness.

Actually, let me reconsider the portrait case which is what matters most for "mobile excellence". Hmm but user is on landscape.

Hmm wait, re-reading the screenshots: images 1-4 are 1615x856 and 1600x900 — landscape desktop. So the user is testing on desktop landscape (a browser window). So issues are landscape.

Let me now actually run the game and take a screenshot of the ORDERS tab, FREAKDEX, FREAK FILE to see the problems. That's the most reliable. Let me check if there's an existing harness that opens these modals. `ff-modals.mjs` opens all modals. Let me look at it.

Actually, better: let me write a quick throwaway script (in preview/, but that's a workspace file... the instruction says keep intermediate scripts outside the workspace). Hmm, but preview/ harnesses already exist in workspace. I'll add a temp script there or in a temp dir. Actually I can just use an existing harness and add screenshots.

Let me read ff-modals.mjs to see how it opens modals and whether it screenshots.

This harness doesn't open the WeeklyModal or CollectionDetailModal. Let me write a temp harness to screenshot the modals I care about at the user's likely viewport (landscape desktop ~1600x900 and maybe a landscape phone). I'll create a temp script outside the workspace? The instructions say keep intermediate scripts outside the workspace root. But the harnesses live in `preview/`. Since existing harnesses are there, adding a temporary one there is consistent... but the instruction says to keep intermediate-only scripts outside it. Hmm. I could put it in the system temp dir. But then module import of puppeteer-core requires node_modules resolution — running from the workspace dir with a script elsewhere is fine if I use `node --experimental` ... actually puppeteer-core is resolved relative to the script location, not cwd. So a script outside the workspace can't resolve puppeteer-core.

Simplest: create `preview/_tmp-shots.mjs`, run it, then delete it. That's acceptable as a temporary artifact; I'll delete it after.

Let me create it to:
- open WeeklyModal at ORDERS tab, screenshot
- open DexModal COLLECTION tab, screenshot
- open CollectionDetailModal, screenshot (need to click a cell)
- at viewport 1600x900 dpr1 and also 1280x720

Actually, let me first make sure dev server is running.

Let me check terminal status. The summary says server running at 5287. Let me verify quickly by checking if there's a running command. I'll just run a curl-like check... Actually simpler: start the dev server if needed. Let me check with a RunCommand that hits the port.

Let me create the temp harness and run.

Let me think about the viewport. The screenshots are 1615x856 and 1600x900. Hmm, 1615x856? That's odd. Maybe 1600x856? Actually the first two images are 1615x856 per the rendering. Let's use 1600x900 desktop and also 1366x768.

Now, let me write the harness.

Key: to open CollectionDetailModal, I need to click a grid cell. Easier: call `new CollectionDetailModal`? Not accessible globally. I can find the DexModal and trigger a cell's pointerup. Alternatively, the DexModal's grid container has cards with 'pointerup' listeners; I can emit 'pointerup' on the first card.

Let me write:

```js
window.__T = {
  sc: () => window.__game.scene.getScene('Game'),
  closeAll: () => window.__T.sc().children.list.filter(o=>o.dim&&o.win&&o.content).forEach(m=>m.close&&m.close()),
  top: () => { const l = window.__T.sc().children.list.filter(o=>o.dim&&o.win&&o.content); return l[l.length-1]; },
  settle: () => { const m = window.__T.top(); if(!m) return; const s=window.__T.sc(); s.tweens.killTweensOf(m.win); s.tweens.killTweensOf(m.dim); m.win.setScale(m.fitScale()).setAlpha(1); m.dim.setAlpha(1); },
};
```

To open weekly orders: `sc().openWeekly(); const m = top(); m.show(1);`
Then settle, screenshot.

To open dex: `sc().openDex(); const m=top(); m.show(0);` settle, screenshot.

To open detail: after dex collection shown, find the grid cards. The DexModal has `this.grid` (private) → `m.grid`. Its list are cards. Emit pointerup on first: `m.grid.list.forEach(c=>c.emit('pointerup'))` → but each creates a new CollectionDetailModal. Just emit on the first one. Then top() is the detail modal. settle, screenshot.

Let me write it.

Also need to set tutorial to 5 first (like ff-modals) to hide bubble.

Let me write the temp harness.

Regarding "device" for screenshot: use full-page screenshot of the browser viewport.

Let me write and run.

Also I want to see the STORM pill and tutorial bubble. For the storm pill, I can force `gs` storm. Let me check how storm is represented: `hud.update(dt, stormLeft, stormLabel)`. In GameScene there's presumably `this.stormLeft`. Let me grep for stormLeft in GameScene.

Let me just also force it: find the storm variable on the scene. I'll grep.

Let me grep GameScene for `storm`.

Let me read GameScene lines 100-200 and 280-300 to understand layout and belt, and the PARTS label.

Let me check if the dev server is running and take diagnostic screenshots.

Server is running. Let me create a temp harness to screenshot the weekly orders tab, dex collection, freak file, tutorial bubbles, and storm.

I'll write it in preview/_tmp.mjs and delete afterwards.

Viewport: use the user's likely: 1600x900, dpr 1. Also 1366x768. And maybe a portrait one to check portrait too. Let me do 1600x900 and 1366x768 and port390x844.

Let me write.

For tutorial: set state.d.tutorial = 0..4 and call tutorial.show(); screenshot each step. Actually to see the bubble layout, I can call show() for each step. The bubble positions depend on portrait. Good.

For storm: set `s.eventKind='storm'; s.eventEnd=Date.now()+4000; s.tutorial.step`... Actually `hud.update` uses `this.eventKind`. Setting `s.eventKind='storm'` and `s.eventEnd=Date.now()+4000` then wait a frame → pill visible.

Hmm but `update()` also does `if (this.eventKind && now >= this.eventEnd) this.endEvent();`. With eventEnd in future it's fine.

Let me also increase money so it's not tiny.

Let me write the harness now.

For the Freak File modal: open dex, tab 0, then trigger a card pointerup. Note: the DexModal is created; `m.grid` is the container. Let's do `m.grid.list[0].emit('pointerup')`. That should create CollectionDetailModal. But the create happens inside the listener `() => new CollectionDetailModal(...)`. Emitting 'pointerup' works.

Actually careful: `.list` may include the 'Nothing matches' text if empty. With tutorial=5 and some data, should be fine. Let me instead find a child that has listeners: filter by `c.input`. I'll just emit on the first child that has `input`.

Let me write.

Also for weekly: `sc().openWeekly()` then `m.show(1)`.

Let me write the file.

The report: orders modal `bb:1449` exceeds `vh:1080` → content overflows the modal window (winH=900). That confirms the ORDERS tab content extends beyond the modal (bottom at 1449 vs window bottom ~46+900=946). So cards are being clipped.

Wait, `by:46` is the top of the window, and `bb:1449` — the content bounds extend way past. So the ORDERS tab has content overflowing vertically. The window is 900 tall but content spans to 1449 → 500px overflow. Actually the `win` container is the modal window; children beyond get clipped or spill. Let's look at the screenshots.

Also detail: winH=780, bounds 106..935 → 829 tall, window top 106, window height 780 → bottom 886; bounds bb=935 → overflow by ~49. Hmm, so freak file also overflows slightly (the share button at y=104? no). Actually the detail modal has a share button at y=104 which is inside. And the close button... hmm. bb=935 vs window bottom 886 → 49px overflow, likely the glow (excluded) or... Actually we exclude fx:glow. Hmm.

Let me look at the screenshots.

Also the portrait detail: by:396, bb:1485, window 1040 tall → 396+1040=1436 vs 1485 → 49 overflow too. Consistent ~49px overflow = probably the title banner sticking out at top? No, that'd be negative. It's at the bottom. Maybe the "Variants of this freak collected" text? Hmm.

Wait in CollectionDetailModal for owned, the content: title at y=24, subtitle y=82, income y=stageY+70, variants y += 54, and a round share button at (104,104) — that's near top. Nothing near bottom. So bb=935 with window bottom 886... The window's origin — is `win` centered at screen center? `this.win` position? The report's bx/by are from bounds of children, and win.x/win.y... Actually I computed x0 from children bounds, so bx/by are the min child bounds, not the window position. The window (panel) is a child too (panelTex image) so it's included. So bounds include the panel: panel spans the full window. Window winW=720, winH=780. bounds width = 1320-600=720 ✓. Height = 935-106=829 > 780. So something extends 49px below the panel.

167? Hmm. In the CollectionDetailModal, `this.add_` adds to `this.content`? Let me check the Modal base and how content is positioned. Also the title banner: `title: 'FREAK FILE'` — Modal draws a title banner above the panel, which would extend above (negative). But bounds start at 106 = panel top? Let me check.

Actually the ~49px overflow at the bottom in both portrait and landscape for CollectionDetailModal suggests a systematic thing: maybe `this.text()` helper places text with origin 0.5 and the last text is within. Hmm.

Let me just look at the screenshots to see the actual visual problems. Let me view them.

Let me look at: desk1600x900-orders.png, desk1600x900-dex.png, desk1600x900-file.png, desk1600x900-tut*.png, desk1600x900-storm.png, and portrait versions.

I'll read the images.

Now I can see the problems:

**ORDERS tab:** The cards are drawn but their contents (customer face circle, texts) are misplaced — the 4 cards are drawn overlapping. Look: the first card (top) has no visible face/text; there's a circle at (160,150) purple, another at (155,255) cyan, another at (155,360) yellow — these are the customer faces of cards 1,2,3 stacked on the LEFT edge, but the card panels are drawn as big rounded rectangles spanning the width at y 155-250, 255-350... Actually I see 3 card panels with the faces on top of them, and the 4th card "Hex / Data Wraith / Wants a Legendary freak or better / IN PROGRESS" at the BOTTOM (y 480-520) with a WAITING button at bottom-right. So the layout is a mess: cards overlap and the text of the last card is rendered at the bottom outside its card.

Why? Because `orderCard` uses `x` and `y` as the card's top-left, but then it positions children using absolute `x + ...` and `y + ...` while adding them to `card` container which is at (x,y). So the children get DOUBLE offset! 

Look: `card = scene.add.container(x, y)` then `card.add(scene.add.image(0, 0, panelTex...).setOrigin(0))` → panel at container-relative (0,0) = absolute (x,y). Good.
But `customerFace(scene, x + 104, y + ch/2, ...)` → absolute (x+104, y+ch/2), and adds to card → becomes (x + x+104, y + y+ch/2) = double! BUG.

Similarly `txt(scene, tx, y + ...)` where tx = x + 200 → added to card → double offset. And the Button at `(x + cw - 170, y + ch/2)` → double offset.

So ALL children except the panel are double-offset. That's why the content appears shifted down-right by (x,y).

Wait, but the text "Hex..." appears at bottom. Let's verify: x0 = (1480-1320)/2 = 80, y0=196. For i=3: y = 196 + 3*(182+16) = 196+594 = 790. card at (80, 790). Panel at (0,0) rel → abs (80,790), spans 1320x182 → 80..1400 x 790..972. In the screenshot (canvas 1920x1080 scaled to 1024 wide, cssScale 1024/1920=0.533): panel abs x 80→ (80+? ) hmm the modal is centered: modal win at screen center 960,540 with w=1480 → panel spans x 220..1700, y 90..990 in logical. Wait but bounds said bx=220. Hmm, the modal container is positioned so that (0,0) of the modal is at window top-left. The `content` container.

Anyway, the point: children double-offset → text appears at (x + tx, y + y+...) which is way off → explaining "Hex" at the bottom-left around y=480 in the screenshot (logical ~900) and x ~300.

Hmm, actually abs y of "Hex" text = card.y + (y + 42) = 790 + 790 + 42 = 1622?? That's beyond. Hmm, that doesn't match.

Wait, maybe I misread. Let me re-read the code carefully:

```js
private orderCard(o, i, x, y, cw, ch, income) {
  ...
  const card = scene.add.container(x, y);
  card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(claimed ? 0.7 : 1));
  customerFace(scene, x + (portrait?104:100), y + ch/2, ...).list.forEach((g) => card.add(g));
```

`customerFace` returns a container; `.list.forEach(g => card.add(g))` adds the *children* of the face container to `card`. But those children have positions relative to the face container (centered at 0). Actually `customerFace(scene, x, y, ...)` creates a container at (x,y) with children at local coords. Then `.list.forEach` takes children (local coords around 0) and adds them to `card` → they render at card position + local coords, i.e., NOT at the requested world position. So the face ends up at card's origin, not at (x+104). Hmm — so the faces appear near the card's top-left corner, not mid-card.

Hmm, that explains the circles at the left edge near the top of each card! The circle at (160,150) etc. Actually faces appear at card origin + small local offsets.

And the text: `card.add(txt(scene, tx, y + (portrait?56:42), ...))` where tx = x + 190. txt positions absolutely at (tx, y+42), but added to card at (x,y)? No wait — `card.add(...)` adds the text as a child; its x,y are set by txt() to (tx, y+42) which are ABSOLUTE-ish coordinates in the modal content space, but since it's a child of `card` at (x,y), the final render = (x + tx, y + y + 42). Double offset.

For i=0: x=80,y=196 → text at (80 + 270, 196 + 196+42) = (350, 434) in content space. Hmm content space origin? The modal content is clipped/positioned... 

Actually, the reported bounds bb=1449 and the screenshot shows "Hex" (card i=3) near bottom. Let's compute for i=3: x=80, y=790. Customer name text at (x + tx, y + (y+42)) = (80+270, 790 + 790+42) = (350, 1622). Minus?? Hmm the screenshot shows it at ~y=490/576*1080 ≈ 918 logical. Hmm, 1622 ≠ 918.

Hmm, maybe the content container has an offset. Let me check Modal implementation: `this.content` probably at (0,0) inside win, and win at (w/2? ...). Let me read widgets.ts Modal.

Regardless — the layout is clearly broken: cards' contents are misplaced. Actually wait, maybe not double offset. Let me recompute assuming content origin at (0,0) and win at (960,540) with win origin... The measured bounds bx=220, by=46, br=1700, bb=1449. If the panel (card i=0 panel) is at content(abs) (80,196) with size 1320x182. The modal win is at screen center. Let me get the Modal code.

Hmm, actually, hold on. Let me reconsider: maybe `orderCard` passes x,y already relative to content but children use absolute x,y (i.e., NOT double). Let's test: if children positions are absolute in content space, then `txt(scene, tx, y + 42)` with tx=x+190=270, y+42=238 → text at content (270,238) which is inside card 0 (x 80..1400, y 196..378). That looks RIGHT. But then adding to `card` (at 80,196) makes it (350, 434) — wrong.

Unless... the card container is added to page, and page is at content origin. So yes double offset.

Hmm, but wait: for the panel they used `card.add(scene.add.image(0,0,...).setOrigin(0))` — relative (0,0) which is correct for a child. But for everything else they used absolute coordinates. So the code is inconsistent → bug. The intent was clearly that `x,y` are absolute and the container is a grouping with offset... Actually if the container is at (x,y) and children use absolute coords, that's a bug. Unless the container should be at (0,0).

So the fix: make `orderCard` use container-relative coordinates for all children (subtract x,y), OR create the container at (0,0) and keep absolute coords. The simplest: create `card` at (0,0) and add absolute-positioned children. But `contractCard` and others use relative coords consistently (e.g., `card.add(txt(scene, 22, ...))`), so those are fine. Only `orderCard` mixes.

Let me look at `orderCard` again fully:
- panel: image(0,0) origin(0) → relative ✓
- customerFace(scene, x+100, y+ch/2, ...).list.forEach(g=>card.add(g)) → the face container's children have local coords; they get added to card → they'd render at card + local = (x + local, y + local). The face was created centered at (x+100, y+ch/2) but its children local coords are around (0,0) plus the internal offsets. So they render near (x, y) — top-left of card. That matches screenshot (circles at card's left edge, near top-ish).
- txt at absolute tx=x+190, y+42 → added to card → (2x+190, 2y+42)?? 

Hmm wait, but the screenshot shows the cards visually as 3 stacked rectangles (y ranges) and only the "Hex" text visible. Where are cards 0,1,2 texts? They'd be at (2*80+270, 2*196+238) = (430, 630) for i=0; i=1: y=394 → (430, 1026); i=2: y=592 → (430, 1422); i=3: y=790→(430,1818). Hmm those are beyond. But the screenshot shows Hex at ~918 logical.

I think I'm overanalyzing without the Modal offsets. Let me just read widgets.ts Modal to get content/win positioning.

Actually, it doesn't matter much — clearly the ORDERS tab is broken by inconsistent coordinates. Let me confirm the bug is the mixed coordinate spaces, then fix by making everything relative to the card container (i.e., subtract x and y), which is the convention used by contractCard and ultimateCard.

Wait, but hold on. Let me double check `customerFace`. Let me find its definition.

Also for the FREAK FILE: the screenshot shows the freak file with the creature as a **black silhouette** (not owned → tintFill dark) and the title missing?! Actually "FREAK FILE" title is there, subtitle "COMMON • NORMAL". But the creature name text ("NOT DISCOVERED YET") is NOT visible — because the title text at y=24 overlaps the "FREAK FILE" banner? Let's see: the modal has a title banner "FREAK FILE" at top center. And `this.text(cx, 24, owned ? fam.secret.name : 'NOT DISCOVERED YET', ...)` at y=24 — which is UNDER the title banner → hidden/overlapped. That's the "looks extremely bad".

Hmm, and for owned it'd show the name but overlapping the banner too.

Also the creature is a black silhouette because not owned. And the layout is sparse/ugly: giant empty space, small hint text, and the big sunburst. The user says "fix the freak file and freakdex it looks extremly bad".

The FREAKDEX screenshot: let me look at tmp-desk1600x900-dex.png.

Let me read it and the tutorial/storm images.

Actually, I realize the CollectionDetailModal content overlaps the modal title banner. Let me verify by reading widgets.ts Modal.

Let me read the images first (dex, tut0..4, storm).

Now I see:

**STORM pill (landscape desktop):** It's at the left, at y≈88-120 (logical ~165-225), overlapping... Actually in this screenshot, the belt (dark strip) is at y≈130-175 (logical ~245-330). The pill is above the belt at y≈88-120 → logical 165-225. The belt frame top = 236. So the pill bottom 225 < 236 — just above. But the spawner is at the far left. Hmm, the pill at x≈160-310 (logical 300-580) sits in the region where a part could be. In this screenshot there's a green creature at x≈125 (logical ~235) at y≈105 — that's a part above the belt (spawning), partly behind the pill? Actually the creature is left of the pill. Hmm the pill starts at x≈160.

Wait, actually looking more carefully: the pill is drawn at the LEFT, over the belt-ish area but above the belt frame. It doesn't obviously block the belt here. But in the user's screenshot 5, the pill at that position overlapped parts. Actually in the user's screenshot the pill was at x≈210-490 y≈110-160 and a blue creature was right behind/under it at x≈450.

Hmm. In my screenshot, this is right after boot with 0 parts on the belt (everything empty). So we can't see the collision. But the pill's vertical band (165-225 logical) is within the part flight path (parts spawn at beltY-150=100 and descend). Actually parts spawn at y = beltY - 150 = 100? "parts spawn above at y-150 and drop to the belt". So parts fall from y=100 to y=250. So they pass through 165-225.

Hmm, but in my screenshot, the pill is at logical y ~165-225, and the belt's visible dark strip starts at ~245. The region 165-225 is background wall. Parts in flight pass through it.

So to make the storm pill not block conveyor content, the cleanest is to **move it up into the top-bar band** where no parts fly. But the top-bar band (y 10..~132) in landscape: at x 300-580 there's the money panel (mx=250..650, y 10..106). So the pill would collide with the money panel.

Alternative: Move the storm pill to the **top-center-left**, i.e., ideally we want it in the gap between the money panel and the boost button. Let me reconsider the landscape top row layout at 1920x1080 logical... wait no, the logical canvas is always 1920x1080 in landscape. cssScale for 1600x900: 1600/1920=0.833. So logical 1920x1080 always for landscape.

Let me recompute landscape top row at logical 1920x1080: 
- cssScale = min(1600/1920, 900/1080) = min(0.833, 0.833) = 0.833. cssTarget(scene,46) = 46/0.833 ≈ 55 → minBox ≈ 55? Let me check cssTarget. Probably ceil(px / screenScale). rb = max(122, 55) = 122. rstep = 138.
- x=1920-20=1900; settings center 1839; x=1762; dex center 1701; x=1624; upgrades center 1563; x=1486.
- daily: dailyW=300, dailyX = 1486-150=1336; dailyY=y=71. x -= 316 → 1170.
- weekly center = 1170-61 = 1109; x=1032.
- lab: labX = mx-24-61 = 250-24-61=165; labY=172.
- boost: slotL = 250+400+16=666; bw = max(180, min(250, weeklyBtn.x - rb/2 - 16 - slotL)) = max(180, min(250, 1109-61-16-666=366)) = 250. boostX = 666+125=791. spans 666..916.
- daily spans 1186..1486. weekly at 1109 (round 122 → 1048..1170).
- So top row: money 250..650, boost 666..916, [gap 916..1048], weekly 1048..1170, daily 1186..1486, upgrades 1502..1624, dex 1640..1762, settings 1778..1900.

So there IS a gap 916..1048 (132 wide) between boost and weekly, plus the region left of money panel (0..250) which has the PARTS sign at top-left and spawner.

Hmm, pill width 280 won't fit in 132 gap.

But we could reduce pill width. Or place the pill at x 0..250 region but at y aligned with top row (y=71): spans y 36..106, x maybe 13..230. That overlaps the PARTS sign (top-left corner). Where is PARTS sign? In the screenshot, "PARTS" is at top-left x≈45/1024*1920 = 84, y≈14/576*1080=26. Hmm it's at logical (84, 26)? That's within 0..250, y<40.

So a pill at y 36..106 would be just below the PARTS sign (which ends ~45). Marginal overlap.

Alternatively, put the storm pill in the top-left corner but *replace* nothing... risky.

Alternative approach: **Make the storm pill vertical/compact and place it at the far top-left corner overlapping the PARTS sign area**? Not great.

Hmm, let me reconsider. What does the user consider "blocks the conveyor"? In their screenshot, the pill sat right where a part was. Perhaps simply moving the pill UP so it's clearly above the belt (in the top bar band) resolves the perceived issue, even if it overlaps the money panel a bit... no, overlapping money is worse.

Wait — actually maybe the cleanest: put the storm pill at the **right side of the top bar**, no room.

Alternative: Change the storm indicator from a pill to a **compact badge directly attached to the belt's left spawner** — e.g., render it as a floating label right above the belt but at the far left where the spawner is (x≈120)? Still there.

Hmm OK, think differently: maybe show the storm indicator in the **money panel** as an extra line, or as a **banner across the top of the belt** but only in the region of the belt's top edge... 

Actually, you know what — maybe the best solution given constraints: place the storm pill at the **very top center of the screen, vertically centered with the top-row buttons**, and reduce the top-row... no.

Hold on. Let's reconsider: Is there really no free top-bar space? What about **above the belt but in the gap between the FUSION LAB panel and the belt**? No, that's where the belt is.

What about the **bottom of the screen**, below the fusion/pods panels? In landscape, fusion panel at (26,354) and pods at (width-PODS_W-26, 354). Their heights... The bottom edge of the screen (y ~1000-1080) might be free. In the screenshot, the bottom shows the panels extending to the bottom. Hmm.

OK here's another thought: The pill is only 70 tall. The belt band that has parts is roughly y 100..260 (parts in flight) plus the belt itself 236..340. The top bar occupies y 10..132 with buttons but there are gaps.

Simplest robust fix that clearly addresses the complaint: **move the storm pill to the top-left corner area, at y = 71 (aligned with top-row buttons), x centered at ~135** → spans x 5..265, y 36..106. This is in the top bar band, above the belt, left of the money panel. Only conflict: the PARTS sign at top-left (logical y up to ~45, x 45..135). The pill top at 36 would overlap the PARTS sign slightly.

Hmm, but actually is the PARTS sign part of the belt/spawner decoration? It says "PARTS" and there's a red dot. It's at the top-left corner. Overlapping it isn't a "conveyor" problem but it'd look bad.

Let me check where the PARTS sign is drawn. grep.

Actually, maybe better: shrink the pill and place it centered in the **gap between the money panel and the boost button**? There's no gap (money ends 650, boost starts 666).

Hmm what about **below the top bar on the right side**, e.g., under the weekly/daily buttons at x ~1200, y ~150? Parts fly there too.

OK, alternative idea: since parts fly across the whole belt, but the pill is only visible for a few seconds, maybe the acceptable fix is to place the pill **directly on the belt** (centered) — no, worse.

Let me step back and think about what's practical & good UX: The storm indicator should be prominent but not cover gameplay. The best place is the top bar. Given no room in the top bar, we could **shrink the money panel** or **place the pill overlapping the belt's decorative top rail** deliberately styled as an "event banner" that doesn't hide parts... 

Actually! Here's a clean idea: make the storm indicator a **thin banner attached to the top edge of the belt** spanning the belt's width but only ~40 tall, positioned so it sits ON the belt's top frame (y = beltY - 14 area) — no, that covers parts on the belt.

Another clean idea: put the storm timer **into the money panel** as a third line or replace income text temporarily. E.g., when storm active, show "STORM 4s" in the money panel. Hmm, that changes the money display.

Hmm, honestly, maybe the simplest and most acceptable: move the storm pill to the **top-left, above the belt but left of the money panel**, and move the PARTS sign out of the way if needed. But we might not need to: the pill could go at y=71 centered x=135, and if PARTS sign is at y 10-45, there'd be slight overlap. Let me check PARTS sign location.

Let me grep for 'PARTS' in src.

Actually the "PARTS" sign is likely texture on the spawner machine drawn in Belt or a texture. Let me grep.

Let me also read widgets.ts Modal to understand content/win offsets, and the Tabs badge (circles).

Let me do these reads/greps.

Let me probe the actual runtime positions to confirm the ORDERS layout bug.

Now it's crystal clear! The card children are DOUBLE-offset:

Card 0 container at local (80,196). Its children:
- name text local (270,238) → but 270 = x + 190 = 80+190, and 238 = y + 42 = 196+42. So the text's LOCAL position within the card is the FULL content position (270,238). Rendering → content (80+270, 196+238) = (350, 434). WRONG — should be content (270,238), i.e., local should be (190,42).
- face children at local (0,0), (16,-8), (0,27) → render at content (80,196) etc. Should be at (180, 287).
- button local (1230,287) → content (1310, 483). Should be (1230,287) → i.e., local should be (1150, 91).

So indeed double-offset. My earlier eyeball was wrong. Only card i=0's contents were visible in the screenshot? No — the screenshot showed one set of texts "Hex / Data Wraith / Wants a Legendary freak or better / IN PROGRESS" and the WAITING button at bottom right. Those are card i=1's contents? Card 1: container (80,394) → children local (270,436) → content (350, 830) → screen ((350+220)*0.533, (830+90)*0.533) = (304, 490). Yes! That's the "Hex" we saw. And card 0's content at content (350,434) → screen (304, 279) — hmm that would be visible too. But maybe it was hidden behind card 1's panel (which is drawn later, on top). Card 1's panel spans content 394..576 → screen 258..355. Card 0's text at content y 434 → screen 279 → behind card1's panel? Card1's panel is added in card1 which comes after card0 → drawn on top → yes hides card0's text. And card0's WAITING button at content (1310,483) → screen (816, 305) → that's the button visible at the right in the screenshot at y≈300 ✓.

OK so confirmed: **double-offset bug in `orderCard`**.

Great. Now the fix for (d): make `orderCard` children use card-relative coordinates. Plus reduce ch so 4 cards fit in landscape (900 window).

Now let me also confirm `customerFace` and `orderText`.

Let me grep for them.

Also I need to double-check `contracts()` tab `contractCard` — it uses relative coords (22, ...) and container at (x,y) → correct. Good, and the contracts screenshot should be fine. (Not complained about.)

Now issue (c): FREAK FILE + FREAKDEX look bad.

FREAKDEX screenshot analysis:
- Header: "Creature Collection 0/72 (0%)" at content y=138 — that's fine but it overlaps? The tabs at content y=100 with bh=70 → 65..135. The "Creature Collection" text at y=138 (size 28) spans ~124..152 → overlaps tabs bottom slightly. In the screenshot, the text "Creature Collection 0/72 (0%)" appears right below the tabs and "BADGES 0/11" below it — looks cramped/overlapping the tab row. Actually in the screenshot it looks like text is squeezed between tabs and the "Next goal" line.
- "Next goal: Collect 25% of all freaks" at y = stripY - 26 = 190 (landscape), and progress bar at y=228. And chip rows at chipY=260, chipY2=260+54+10=324. sortY = 324+27+16+33 = 400. gridTop = 400+33+18 = 451.

Wait, but in the screenshot the chip rows (ALL/COMM/UNCO/...) appear at y≈186 and ≈220 (screen) → logical 349 and 413 → content 259 and 323 ✓. And "Next goal..." at screen y≈147 → logical 276 → content 186 ✓. And "Creature Collection" at screen y≈122 → logical 229 → content 139 ✓. And BADGES at screen y≈135 → logical 253 → content 163 ✓ (overlaps? BADGES at 166, Creature Collection at 138 — 28px apart, both size 28 and 18 → they overlap visually! "Creature Collection 0/72 (0%)" is 28px tall centered at 138 → 124-152; "BADGES 0/11" size 18 centered 166 → 157-175. OK not overlapping. But the tabs bottom is 135, and Creature Collection top 124 → overlap with tabs!

Yes! In the screenshot, "Creature Collection 0 / 72 (0%)" text is partially behind/overlapping the tab buttons' bottom edge. Look: the text baseline is right at the tab bottom. It looks cramped.

Hmm, actually looking at the dex screenshot: "Creature Collection 0 / 72 (0%)" is clearly overlapping the bottom of the tabs row. And "BADGES 0/11" is squeezed under it. It's ugly.

Also the grid cells: 12 cols × 6 rows, all "???" with dark silhouettes — fine, but the cells look plain with the "???" labels tiny. Also there's a lot of vertical empty space at the bottom (grid ends at ~y=500/576 → logical 938 → content 848, window h=900). Hmm.

The user says "it looks extremly bad". So we need to improve the visual design of the FREAKDEX.

Given the scope, what are concrete, high-impact fixes?
1. Move the "Creature Collection n/72" and "BADGES" lines below the tab row properly (start content at ~y=150+), with clear spacing.
2. Maybe the header text overlapping.

Hmm, wait. Let me re-look at the FREAK FILE screenshot: the name text is hidden behind the "FREAK FILE" banner. Also the modal is 720x780 with a big sunburst and the creature silhouette small at top; lots of empty space; hint text in the middle. It looks bad because:
- Name hidden under banner.
- Content vertically not centered: the creature is at stageY=380 with scale, hint text at y=450-530, and the rest empty.
- For owned: income + variants + share button.

I need to restructure CollectionDetailModal to be a proper "freak file": title/name below the banner, portrait, stats, and for unowned show hint nicely.

Let me decide the concrete redesigns:

**CollectionDetailModal (FREAK FILE):**
- Move `cy` for name to y = 96 (below the title banner which ends ~44). Actually let's place the name text at y=104 and the rarity/variant line at y=158.
- Portrait stage: stageY = portrait ? 470 : 420? Keep.
- Then income/variants below.
- For unowned: show a locked silhouette + hint, plus a lock icon.
- Add a subtle "frame" border around the card for polish.

**DexModal (FREAKDEX):**
- Fix the header overlap: move the "Creature Collection" line to y=150 and BADGES to y=186 (landscape), strip at 224, chips etc. Actually the tabs are at content y=100 and bh=70 → bottom 135. So start content at y≥150.

Hmm, but portrait tabs bh=124 → bottom 162. And portrait content starts at 138 currently! So in portrait "Creature Collection" at 138 overlaps tabs badly (tabs 38..162). Let me check the portrait dex screenshot.

Let me look at tmp-port390x844-dex.png and the tutorial + file portrait screenshots.

Let me read the remaining screenshots: tut0..4 for desk and port, port dex/file/orders.

Let me batch-read a few key ones.

Now I see both clearly.

**Tutorial step 4 (landscape):** The bubble text "Cash rolls in by itself. Keep fu..." is covered by the SKIP button at top-right. Text wraps to width bw-220 = 760-220 = 540, starting at x=40 center-origin... text origin 0.5 centered at x=40? `txt(scene, 40, def.button ? -40 : 0, label, {...})` — origin 0.5 (centered), so text is centered at local x=40 with wrap 540 → spans -230..310. Hmm but the bubble is 760 wide → -380..380. So text spans -230..310. The SKIP button at (bw/2 - 110, -bh/2 + 52) = (270, -98), size 180x64 → spans x 180..360, y -130..-66. Text at local x up to 310 and y around -40±lines. The text's first line extends to x=310 → overlaps SKIP (starts at 180) if the line's y overlaps SKIP's y range (-130..-66). Text at y=-40 with 3 lines (size 30, lineSpacing 6) → lines at approximately y = -40 - 33, -40, -40+33 = -73, -40, -7. Line 1 at y=-73 → spans -88..-58 → overlaps SKIP y (-130..-66) partially → YES overlap. And confirmed in screenshot: "Cash rolls in by itself. Keep fu[skip]" — the SKIP covers the end of line 1.

So the root cause: text is centered at x=40 with a wide wrap that reaches under the SKIP button in the top-right, and vertically the text starts high enough to collide with SKIP.

Fixes:
- Reserve space for SKIP: put SKIP at the top-right and wrap the text narrower and push it down, OR move SKIP to the bubble's top-left/outside, OR place text lower and left-aligned in a region that avoids the SKIP.

Cleanest: keep SKIP in the top-right corner of the bubble, but make the text area avoid the top-right region: i.e., text block starts below SKIP's bottom edge (y > -bh/2 + skipH + margin) — that wastes space. Alternatively put SKIP OUTSIDE the bubble (above it or to the side). In the screenshot, the SKIP sits inside the bubble's top-right overlapping the text.

Better approach: Make the bubble layout a proper column:
- SKIP pinned at the bubble's top-right corner, small.
- Text placed in a region that starts below the SKIP and left of it... 

Hmm, simplest robust: put the SKIP button **outside the bubble**, just above its top-right corner (i.e., at y = -bh/2 - 20 - h/2 in bubble-local, x = bw/2 - w/2). Then text never collides. But then SKIP might collide with other UI (in landscape the bubble is at (0.745*width, 700) → above it is the HUD/belt). Hmm.

Alternative: make the text left-aligned starting at x = -bw/2 + 200 (right of the mascot), with wrap = bw - 400, and vertically centered in the area below SKIP. And put SKIP at top-right. Then text region: x from -180 to 180+... Let me think.

Actually the real problem is the step-4 text is long (3 lines) and the bubble is only 300 tall in landscape. Let me restructure:

For bubbles with a button (steps 0 and 4):
- Increase bubble height to accommodate: text area on top, button below.
- Put text centered horizontally at x=0 (or slightly right of mascot) with wrap = bw - 260 (leaving margin), positioned ABOVE the button.
- Put SKIP at the top-right (over the mascot row area?). Hmm, mascot is bottom-left.

Let me redesign the bubble layout properly:

Bubble local coordinate system: origin at center, width bw, height bh. Bounds: x ∈ [-bw/2, bw/2], y ∈ [-bh/2, bh/2].

Elements:
1. SKIP (when s>=1): top-right corner, inset 12. Size skipW×skipH. → center (bw/2 - skipW/2 - 12, -bh/2 + skipH/2 + 12).
2. Mascot: bottom-left, at (-bw/2 + 78, bh/2 - 30) scale 0.36.
3. Text: a centered block occupying the area right of the mascot and below SKIP.
4. Action button (steps 0,4): bottom-center-right.

New layout proposal (keep it simple & robust):
- Text: `wrap = bw - 200` (landscape: 560; portrait: 760), positioned at x = 30 (slightly right of center to clear the mascot), and vertically positioned so the text block is centered in the region y ∈ [-bh/2 + skipH + 24 (+pad), bh/2 - (button? btnH + 30 : 20)].

But we don't know the text height in advance... Actually we CAN: create the text, then measure `this.text.height` and reposition. That's the robust way: create text with fixed wrap, then compute its height and center it in the available box.

Plan:
1. Reserve top strip if SKIP present: `topPad = s>=1 ? skipH + 18 : 0`.
2. Reserve bottom strip if button: `botPad = button ? btnH + 20 : 0`.
3. Text area: y from `-bh/2 + topPad` to `bh/2 - botPad`; center = midpoint. x center = mascot-free region: the mascot occupies left ~ (-bw/2 .. -bw/2+170) at the bottom. If the text is vertically centered in the middle, the mascot (bottom-left) might overlap the last text line. To be safe, set text x = mascot region: use `textX = -bw/2 + 190 + (textAreaRight)/...`. Simpler: set text center x = 20 and wrap = bw - 240 (leaving 120 margin each side, but the mascot is at left bottom...).

Hmm. Let me simplify by **moving the mascot to the left-center** and making the text block occupy the right ~2/3. Actually in the screenshot the mascot is bottom-left and text is centered — it reads fine except the SKIP overlap. 

Let me look at the layout again in the screenshot: bubble spans x≈560..965 (screen) → logical 1050..1810 (bw=760 ✓), y≈300..450 → logical 563..844 (bh≈281? bh=300 ✓). Mascot at local (-bw/2+80, bh/2-26) = (local -300, 124) → screen (1050+80)*0.533=... let me not.

OK, practical approach: 
- Keep mascot bottom-left.
- Text: origin 0.5, centered at x = +60 (shifted right to clear mascot), wrap = bw - 300 (landscape 460, portrait 660).
- Vertically: place the text block centered between the top pad (below SKIP) and the button top.

And critically, reduce the chance of overlap by measuring text height and centering.

Let me write it:

```ts
const skipH = portrait ? 84 : 64;
const btnH = portrait ? 104 : 84;
const topPad = s >= 1 ? skipH + 16 : 0;          // SKIP strip
const botPad = def.button ? btnH + 24 : 24;      // action button strip
```

Wait, for non-button side steps (1,2,3) bh=240 landscape, no button. topPad = 80, botPad=24 → text area height = 240-80-24 = 136. Text can be up to ~3 lines at size 30 (line height ~36) = 108 → fits.

For button steps (0,4): bh=300, btnH=84 → botPad=108; topPad=80 (s>=1) → area = 300-80-108=112 → 3 lines of 30 → 108 → just fits. Step 0 has s=0 (no SKIP) → topPad=0 → area=192. Step 4 text is long: "Cash rolls in by itself. Keep fusing, fill your pods and buy UPGRADES. Rarer parts and mutations earn way more!" at size 30, wrap 460 → roughly 4-5 lines → 4*36=144 > 112. Overflow!

Hmm. So we need a taller bubble for step 4, or smaller text, or a wider text area.

Let me reconsider: maybe for button steps, put the button on the RIGHT side (vertically centered) and text on the left. Like a horizontal layout:
- Mascot bottom-left, text center-left (large area), button bottom-right.

Actually the simplest robust change: **move SKIP out of the bubble entirely** — place it as a small chip anchored to the bubble's top-LEFT or outside above-right. If SKIP is outside, the text area is the full bubble.

Hmm, but steps 1,2,3 (no button) are fine except SKIP overlapping text. If SKIP is at top-right and text is centered with wrap = bw-240, the text's top line could still reach under SKIP.

OK here's a clean and simple solution that keeps everything inside the bubble and guarantees no overlap:

**Text occupies the left ~70% of the bubble, SKIP occupies the top-right corner, action button the bottom-right.** So:
- `textX = -bw/2 + 190 + textW/2` where textW = bw - 190 - 200 = bw - 390? Hmm for landscape bw=760 → textW=370, that's narrow → step 4 text → many lines.

Alternatively **put SKIP outside the bubble, floating just above the bubble's top-right corner**, and keep the button inside. Then the bubble only contains mascot + text + optional action button. Layout: text centered at x=40, wrap = bw - 240, vertically centered in the region above the button.

For step 4: bh=300, button takes bottom 84+24=108 → text area 192 tall (top half). 5 lines*36=180 → fits in 192. 
For step 0: bh=300, area 192 → text 2 lines fine.
For steps 1,2,3 (no button): area 240 - 24 = 216 → fine.

And SKIP above the bubble: at bubble-local (bw/2 - skipW/2, -bh/2 - skipH/2 - 8). In portrait, bubble at height-bh/2-300 or 820... the space above might collide with HUD but SKIP is small; also it's fine since the bubble is over the play area anyway (it's an overlay). Actually wait — placing SKIP above the bubble means it's outside the panel background → visually it'd be a floating button. That's acceptable and common ("SKIP" chip at top).

Hmm, but if the bubble is at the top (`where:'top'`, portrait y=210 or landscape 140), then SKIP above it would be at y = 140 - bh/2 - 32 = 140-105-32 = 3 (landscape, bh=210) → partially off-screen top! And portrait step 3: by=210, bh=240 → top = 210-120=90; SKIP at 90-42-8 = 40 → fine within screen but close to top.

For landscape step 3 (`where:'top'`), by=140, bh=210 → bubble top = 35; SKIP above → y=35-40 = -5 → off-screen. Bad.

So instead, put SKIP at the top-right *inside* the bubble, and shift the text down to start below SKIP. Let's just do that with measured height:

- skipH = portrait?84:64
- The text area: from `yTop = -bh/2 + (s>=1 ? skipH + 14 : 14)` to `yBot = bh/2 - (def.button ? btnH + 22 : 18)`.
- Create text with wrap = bw - 240 (landscape 520, portrait 720), then reposition to center of the area, and if `text.height > areaH`, shrink... can't easily.

Let me reconsider: increase bubble heights so text always fits:
- landscape: bh = button ? 340 : 300. Hmm, larger bubble might overlap the HUD/belt.

Alternatively reduce the wrap so text lines are wider → fewer lines. Increase wrap: wrap = bw - 150 → landscape 610. The text is centered at x=40 → spans -265..345. SKIP at x 180..360 → still overlap in x. But if the text is pushed down below SKIP's bottom, no problem.

So: keep wrap reasonably wide (bw - 200), push text block below SKIP, center vertically in remaining area.

For step 4 landscape: bh=300; skipH=64; topPad = 64+14 = 78; button strip = 84+22=106; area height = 300-78-106 = 116. Text at size 30 wrap 560: "Cash rolls in by itself. Keep fusing, fill your pods and buy UPGRADES. Rarer parts and mutations earn way more!" ~115 chars. At size 30 in Fredoka, avg char width ~15px → 560/15 ≈ 37 chars/line → 4 lines → 4*36 = 144 > 116. Overflow again.

So the real fix: the step-4 text is too long for a side bubble with a button. Options:
(a) Shorten the tutorial copy.
(b) Make the bubble bigger.
(c) Put the action button on the same row as SKIP? no.

Let me reconsider the design: For steps with a button, use a **taller, wider bubble** in landscape too. In landscape, the bubble is at y=700 (side) with height bh. If bh=380, top = 510, bottom = 890 — near the bottom of the 1080 canvas. The belt is at 250, fusion/pods panels at 354+. The bubble overlays the pods panel (right side). That's what it does now (it floats over the right side). Making it 380 tall is fine.

Let me set landscape bh = def.button ? 360 : 240, and portrait bh = def.button ? 380 : 280. And place the button bottom-right, text above-left.

Hmm, I'm spending a lot. Let me settle on a clean, measured, robust approach:

Implement in `show()`:
```ts
const bw = portrait ? 960 : 780;
const bh = portrait ? (def.button ? 400 : 300) : def.button ? 360 : 260;
...
const skH = portrait ? 84 : 64;
const btnH = portrait ? 104 : 84;
// text box
const topPad = s >= 1 ? skH + 14 : 18;         // below the SKIP chip
const botPad = def.button ? btnH + 20 : 18;    // above the action button
const areaTop = -bh/2 + topPad;
const areaBot = bh/2 - botPad;
const wrap = bw - 210;
this.text = txt(scene, 30, 0, label, { size: portrait?38:30, color:'#2a1838', stroke:null, wrap, lineSpacing:6 });
// center the wrapped block vertically inside the free area
this.text.setY((areaTop + areaBot)/2);
```

Then button at (0, bh/2 - btnH/2 - 18) — centered horizontally? In the screenshots, the GOT IT button is bottom-right-ish (centered at x=40). Let me center the button horizontally at x = portrait?40:20 for symmetry. Hmm, but the mascot is bottom-left, so a centered button is fine.

Wait, if the button is centered at bottom and the mascot is at bottom-left at scale 0.36 (creature ~ 130 tall?), they might overlap. Mascot at (-bw/2+80, bh/2-26) with scale 0.36: CreatureView totalHeight maybe ~360 → 130 tall, so spans y from bh/2-26-130 = bh/2-156 to bh/2-26. In landscape button at (0, bh/2-60) spans bh/2-102..bh/2-18, x -150..150. Mascot x spans -390+80±(width*0.36/2). Creature width ~200*0.36=72 → x -382..-238. No overlap with button x -150..150. Good.

Hmm, but currently the button is at x=40 and the mascot at bottom-left; in the screenshot the button "GOT IT!" is centered-ish at x≈780 screen → logical 1463; bubble center logical = 0.745*1920 = 1430; so button center local x = 33 ≈ 40 ✓. OK.

Now also SKIP: place at (bw/2 - skW/2 - 14, -bh/2 + skH/2 + 14).

And the text wrap: with wrap = bw-210 = 570 (landscape) and text centered at x=30: text spans x from 30-285 = -255 to 315. SKIP spans x from bw/2-skW-14 = 390-180-14=196 to 376. Since the text is below SKIP's y range, no overlap. ✓

For portrait: bw=960, wrap=750, text center x=30 → spans -345..405. Bubble half-width 480; SKIP spans 480-240-14=226..466. Text below SKIP → fine. But text at x 405 vs SKIP x 226 — vertically separated. OK.

Now, does the text fit? 
- Step 4 landscape: text area height = 360-78-104 = 178. 4 lines * (30+6+... ) roughly 4*40=160 → fits.
- Step 0 landscape: s=0 → topPad 18; botPad 104; area = 360-18-104=238. Text 2 lines → fine.
- Steps 1,2,3 landscape: bh=260; button none → botPad 18; topPad (s>=1) 78 → area = 260-78-18=164. Step 3 text: "It lives! Put your freak in a Display Pod. Freaks in pods earn cash every second." ~80 chars → 3 lines at wrap 570 (37 chars/line → 3 lines) → 3*40=120 → fits ✓. Step 2: "Perfect! Now smash that FUSE button to stitch them together!" → 2 lines ✓. Step 1: "Tap parts on the conveyor to grab them. You need a HEAD, a BODY and some LEGS." → 2-3 lines ✓.
- Portrait: bh 400/300; sizes 38, lineSpacing 6 → line ~50. Step 4 portrait: area = 400 - (84+14) - (104+20) = 400-98-124=178 → 4 lines*50=200 > 178. Hmm portrait wrap=750 at size 38: char width ~19 → 39 chars/line. Step 4 text 115 chars → 3 lines → 150 ✓.

Let me double check with the portrait screenshot of tut4 to see how many lines. Let me read tmp-port390x844-tut4.png.

Also need to verify the `where:'top'` step 3 in landscape: by=140, bh=260 → bubble spans y 10..270. Top row HUD buttons are at y 10..132 → the bubble overlaps the HUD! In landscape step 3 the bubble at y=140 with old bh=210 spanned 35..245 — already overlapping the HUD. In the user's screenshot 3, the bubble is at the top overlapping... it covers the money panel region partially and the belt. Hmm, in the provided screenshot 3, the "It lives!" bubble is at top-center covering the belt. It overlaps the money panel? The money panel is at x 250-650 logical; the bubble (bw=760) at center 960 → spans 580..1340. So it overlaps the daily/boost buttons region. In the screenshot the bubble covers the "2x CASH"? Actually screenshot 3 shows the bubble at top covering the belt area, and the top HUD is visible with money etc. Hmm, in screenshot 3 the bubble is lower (y≈35-180 screen of 856 → logical 44-227). It overlaps the belt (beltY 250 → frame top 236). So bubble bottom 227 < 236, just above the belt. OK.

But it covers the DISPLAY PODS header and the reveal modal behind. Whatever.

With bh=260 landscape, bubble spans 10..270 → covers the belt top (236..270). Slightly worse. Hmm. Maybe for the `top` step in landscape, keep by = 150 and bh = 240 (no button) → spans 30..270. Ugh.

Alternatively for step 3 (`where:'top'`), position it so it sits below the top bar and above the belt: in landscape the gap between top bar (bottom ~132) and belt (top 236) is 104 tall. Not enough for a 240-tall bubble. So it must overlap something. Currently by=140 centers it at 140 → -? spans 20..260. Hmm, that's what we have. It overlaps the HUD top row a bit and the belt.

Hmm, honestly the tutorial bubble floating over things is expected for a tutorial. The complaint is specifically "the button blocks the text". So let's focus: ensure buttons never overlap text. Good.

But also let me reconsider: maybe a cleaner and less invasive fix is to keep bubble sizes as-is and simply:
1. Move SKIP to the bubble's top-right but shift the text block down (below SKIP) and shrink wrap slightly.
2. For button steps, ensure text is above the button.

But with current bh=300 landscape for button steps, the free area (below SKIP, above button) = 300 - 78 - 106 = 116 → step 4 needs ~144. So we must enlarge bh for button steps in landscape. Let's use 360. And for the `top` step keep 240? The `top` step has no button and s=3 → area = 240-78-18=144 → step 3 text 3 lines*40=120 ✓. And bubble spans by=140 ± 120 → 20..260. Fine (same as before basically, since old bh=210 → 35..245; now 20..260 — slightly bigger).

Hmm, but for the `top` bubble in landscape, I could raise it a bit: by = 150, bh=240 → 30..270. Eh.

Actually, since the bubble is centered at x=width/2 and covers the belt, maybe reduce that overlap by making the top bubble sit at by=140 with bh=240 → 20..260, overlapping the belt top by 24px. Acceptable.

Wait, but does the SKIP button at the top-right of the bubble in step 3 overlap the HUD controls? In landscape, the bubble spans x 580..1340; SKIP at top-right → x ~1140..1340, y ~20..84. The HUD daily button is at 1186..1486, y 10..132 → overlap! In screenshot 3 the SKIP is over the belt/empty area... Let me check screenshot 3: the bubble "It lives!" is at top with SKIP at its right, and behind it the "2x CASH" button? Hmm the screenshot 3 shows SKIP at x≈1010 screen of 1600 → logical 1212. And the daily button "DAILY GOALS" — in screenshot 3, hmm there's a dark UI at right with wrench/dex/gear and a "2x CASH"? Actually screenshot 3 top shows: coin $1.11K, then a dark rounded rect (the bubble), and at right a wrench (green), a ring, a gear. So the boost/daily are hidden behind the bubble.

This is getting complicated but it's a tutorial overlay — it's fine if it covers HUD. The user only complained about button-over-text.

OK, decision: I'll restructure the bubble layout so text never collides with SKIP or the action button, using measured/centered placement and slightly larger bubbles for button steps.

Let me now check the portrait tut screenshots to ensure the new layout works.

Let me read tmp-port390x844-tut4.png and one of tut1/2/3.

Let me read port tut4, port tut3, and port-file.

Now I can see clearly:

**Tutorial portrait step 4:** The text "Cash rolls in by itself. Keep fusi[ng,] pods and spend cash in the SHOP. Rarer parts and mutations earn way more!" is covered by the SKIP button on the right of line 1. Exactly the bug.

**FREAK FILE portrait:** The name text ("NOT DISCOVERED YET") is completely hidden behind the "FREAK FILE" banner. So the modal shows just the banner, then "COMMON • NORMAL", then a big empty area with the silhouette in the middle and hint text. It looks bad/empty. Confirmed.

**FREAKDEX portrait:** "Creature Collection 0/72 (0%)" overlaps the tabs' bottom edge. And "BADGES 0/11" is squeezed. The tab row: COLLECTION/SECRETS/PARTS/STA[TS] — with 4 tabs at bw up to 300 and w=940 → 4*300+3*14=1242 > 940 so bw = (940-42)/4 = 224.5. Tabs centered at w/2=500. OK. And the header text overlaps tabs.

Also the dex grid has 12 rows × 6 cols = 72 cells; the grid looks fine but the bottom has an empty area and the cells are tiny with "???" text touching. It's "OK-ish" but the user says it looks extremely bad. The main visual bug is the header overlap. Let me also improve: the cells' "???" labels are cramped, and there's a big empty gap between the grid and the window bottom in portrait (grid ends at ~y 790/1024 → logical ~1480, window bottom 1596... hmm actually fine).

Let me focus on the concrete defects:
1. FREAKDEX header overlaps tabs → move header down.
2. FREAK FILE name hidden behind banner → move content down + redesign for polish.

Now, let me also check the FREAKDEX in landscape more: header "Creature Collection 0/72 (0%)" at content y=138, tabs bottom at 135 → overlapping. Yes.

So the DexModal content needs to start at y ≥ tabs bottom + gap. Tabs: portrait bh=124 → content y=100 → bottom 162. Landscape bh=70 → bottom 135.

Fix: define a `top` variable = portrait ? 190 : 152 and lay out from there. But there are many hardcoded y values (138, 174/166, stripY 236/216, chipY 300/260, etc.). Simplest: shift them all down by ~(portrait?52:20)? Let me instead compute:

Current: 
- header1 y=138
- badges y = portrait?174:166
- stripY = portrait?236:216
- chipY = portrait?300:260
- chipY2 = chipY + chipH + (portrait?14:10)
- sortY etc.

New (add offset `dy`):
- portrait: tabs bottom = 162 → header1 at 196 (was 138) → dy=+58. badges at 174+58=232, stripY 236+58=294, chipY 300+58=358... Then chips at 358 and 358+72+14=444 (chipH=72). sortY = 444+36+22+42 = 544; gridTop = 544+42+24 = 610. Then rows: portrait cols=6, 72 cells → 12 rows, gap 10 → ch = min(148, (h - 24 - top - 11*gap)/12) = min(148, (1640-24-610-110)/12) = min(148, 896/12=74.7) = 74. That's much smaller than 148 currently. Hmm, currently gridTop = (300+72+14)+36+22+42+24 = 510 → ch = min(148, (1640-24-510-110)/12 = 996/12=83) = 83. So already 83 (not 148). Adding 58 makes it 74. Slightly smaller cells. Acceptable? The cells become 74 tall — with 2 text lines (size 20+19) → cramped.

Hmm. The portrait dex is already tight. Maybe instead reduce the badge/header sizes and merge them into one line to save space, and only shift down by what's needed.

Let me reconsider the portrait DexModal layout to make it clean:
- tabs bottom = 162.
- Header line: "0/72 collected • 0%" + "BADGES 0/11" — combine into ONE line at y=190: e.g. `Creature Collection  0 / 72  (0%)` at size 30 and put BADGES on the right of the same row? Or two lines: y=186 (size 30) and y=220 (size 20).
- Next goal + bar: stripY = 262, bar at 276.
- chips: chipY = 320, chipY2 = 320+72+14 = 406.
- sort row: sortY = 406+36+22+42 = 506.
- gridTop = 506+42+24 = 572.
- rows=12 → ch = min(148, (1640-24-572-110)/12 = 934/12 = 77.8) = 77.

Hmm still ~78. Current is 83. Not much worse.

Alternatively, reduce to a more compact header: drop the "BADGES" line into the same row as the collection counter (right-aligned), freeing ~36px.

Let me design portrait dex header:
- y=186: `Creature Collection` ... hmm. 

Actually maybe simpler: keep the counters line, and put BADGES inline: `0 / 72 (0%)   •   BADGES 0 / 11`. One line at y=190 size 28. Saves a line.

Then:
- nextGoal text at 232, bar at 246
- chips at 296 and 296+72+14=382
- sortY = 382+36+22+42 = 482
- gridTop = 482+42+24 = 548
- ch = min(148, (1640-24-548-110)/12 = 958/12=79.8) = 79.

Similar. OK, cell height ~80 in portrait. Currently 83. Fine.

For landscape:
- tabs bottom = 135.
- counter line at y=160 (size 26).
- nextGoal at y=196? Hmm currently: stripY=216 for landscape; nextGoal text at stripY-26=190; bar at 228. chipY=260.
Let's shift: counter at 160; goal text at 190; bar 210+... hmm.

Let me define for landscape:
- counter y=158 (one line incl. BADGES)
- nextGoal text y=190, bar y=210
- chipY = 240, chipH=54 → chipY2 = 240+54+10=304
- sortY = 304+27+16+33 = 380
- gridTop = 380+33+18 = 431
- rows = ceil(72/12)=6 → ch = min(100, (900-24-431-5*8)/6) = min(100, (445-40)/6=67.5) = 67. Currently gridTop=451 → ch = min(100,(900-24-451-40)/6=385/6=64) = 64. So slightly better.

OK. Both fine.

Hmm, I worry about scope creep. The user said "fix the freak file and freakdex it looks extremly bad". The concrete visual defects are:
- FREAKDEX: header text overlapping the tabs (and generally cramped).
- FREAK FILE: name hidden behind the banner; large empty void; looks unfinished.

I'll fix those precisely and add modest polish (a framed portrait area, better spacing, lock indicator), without a full redesign.

Let me now also handle the SKIP button in the tutorial and the STORM pill.

**STORM pill:** Now, where to move it? Let me re-examine. In landscape, ex = mx+160 = 410, ey=176, pillW=280 → spans x 270..550, y 141..211. The money panel is x 250..650, y 10..106. So the pill sits directly below the money panel. The belt frame top = 236.

Parts: they spawn at (x0+120, y-112) area and fly. Actually from Belt: `this.spawnT` spawns parts at the spawner then they move to the belt. Let me check the spawn position: "parts spawn above at y-150". So parts fall from y=100 → 250. The pill at y 141..211 is in that band.

Given the top bar occupies y 10..132 with the buttons, and the money panel only x 250..650, the left region x 0..250 above y=132 is free except the PARTS sign (part of the spawner texture at x0+120, y-112 = (120,138) with origin (0.5, 0.8) → the texture includes the "PARTS" label near the top of the funnel). From lab.ts: `ctx.fillText('PARTS', 120, 97)` in a texture; the spawner texture is used with origin (0.5, 240/300) at (120, 138) scale 0.82. So texture y=97 maps to world y = 138 + (97 - 240)*0.82 = 138 - 117 = 21. And texture x=120 → world x = 120 + (120-?) hmm texture width? origin x 0.5 → world x = 120 + (120 - texW/2)*0.82. If texW=220 → 120 + (120-110)*0.82 = 128. So the "PARTS" text is around (128, 21) — top-left corner. Matches the screenshot ("PARTS" at top-left).

So in landscape, the region x 0..250, y 40..132 is free of UI (except maybe the spawner's funnel body which spans roughly x 30..210, y 84..250).

Hmm so putting the pill at (125, 86) with size ~230x70 → spans x 10..240, y 51..121. That overlaps the spawner funnel top (y≥84) in x 30..210 → overlap.

Ugh, the spawner occupies the whole left area.

What about x 655..1180 at y ~150-210? That's between money panel bottom (106) and belt top (236) in the region between the money panel and the daily button. Parts fly there too. But hmm, actually parts that fly/land: parts land ON the belt and sit there. The spawner is at x0+120. Parts travel from spawner rightward along the belt. So the belt's "airspace" above x>250 is where parts sit (they're drawn with their base at beltY). A part at rest has its art from beltY-~120 to beltY. So y 130..250 for x across the belt.

So really, ANY y in 100..236 for x in 0..1920 overlaps potential belt content. Therefore the only truly safe place is the top bar band y 10..132 (where the top-row buttons live) — but the pill must fit in the horizontal gaps.

Top row gaps in landscape (1920): 
- x 0..250 (has PARTS sign at top-left, y<45 only!) — wait, the PARTS sign at (128,21) is at y ~5..40. The top row band is y 10..132. So a pill at x 0..250, y 50..120 would overlap the spawner funnel? The funnel top is at y=84 only near x 30..210? Let me reconsider: the spawner image origin (0.5, 0.8) at (120, 138) scale 0.82. The texture is 300 tall, so it spans world y from 138 - 240*0.82 = -59 to 138 + 60*0.82 = 187. So the spawner art spans y -59..187! And width: if texW=220, x from 120-90=30 to 120+90=210. But most of the art is transparent except the funnel. The funnel (from lab.ts lines ~134-171) is drawn somewhere in the middle. The visible funnel is roughly the lower half. From the screenshots, the funnel/machine mouth is at y≈50-200 logical with the "PARTS" sign at its top.

Hmm, in the landscape screenshot the spawner looks like: a small cylinder at top-left (y≈20-70) with "PARTS" label, then a cone/mouth opening. It occupies roughly x 60..200, y 20..200.

So x 0..250 y 50..120 is occupied by the spawner. Damn.

OK so the top-left is out.

What about **x 655..1180, y 10..132**? That's where the boost (666..916) and weekly (1048..1170) buttons are, with a gap 916..1048 (132 wide). A pill of width ~130 could fit there. Too narrow for "STORM 4s" text at size 24? "⚡ STORM 4s" at size 24 ≈ 150px + icon. Tight.

Alternatively **make the storm indicator a compact chip** (icon + "4s") ~120 wide? Hmm.

Alternatively, put the storm pill at the **top-right above the control cluster**? No room.

Hmm, what about the **bottom of the screen** in landscape? The fusion panel is at (26,354) with some height; pods at (width-PODS_W-26, 354). The bottom edge... the screenshot shows panels extending to the bottom edge (y=1080). So no.

OK. Let me reconsider: maybe the best solution is to change the storm indicator to be a **compact badge attached to the right side of the money panel** or **inside the money panel as a third line**. 

Actually! Clean idea: the money panel is 400 wide, 96 tall, with coin + "$X" + "+$Y/s". There's room for a small storm chip to the RIGHT of the money panel if we... no, boost is at 666.

Hmm, what about **stacking the storm chip under the money panel but making it appear as part of the HUD cluster** — the HUD's "event pill" concept. The issue is it overlaps belt content. But does it really matter that much? The user explicitly complained. 

New idea: **Move the pill to the top-center gap and shrink it** — specifically, place it centered in the gap between the boost button and the weekly button (x 916..1048, center 982), width ~128, and make the pill 56 tall at y=71 (top row center). Text "STORM 4s" at size 20 + a small icon. It would fit in 128x56? "STORM 4s" at size 20 ≈ 95px + icon 30 → 130. Tight but with pillW=132 → OK-ish. Hmm, but this gap only exists at desktop; on landscape phones the layout differs.

Let me compute the landscape phone case (568x320): cssScale = min(568/1920, 320/1080) = min(0.2958, 0.2963) = 0.2958. cssTarget(46) = ceil(46/0.2958) = 156. rb = max(122, 156) = 156. rstep = 172.
- x = 1900 → settings 1822; x=1728 → dex 1650; x=1556 → upgrades 1478; x=1384.
- daily: dailyW=300, dailyX=1384-150=1234; x -= 316 → 1068.
- weekly center = 1068-78=990; x=896.
- lab: labX = 250-24-78=148; labY=172.
- boost: slotL=666; bw = max(180, min(250, 990 - 78 - 16 - 666 = 230)) = 230; boostX = 666+115=781 → spans 666..896.
- daily spans 1084..1384.
So gap between weekly (912..1068) and daily (1084..1384) = 16px. And between boost (666..896) and weekly (912..1068) = 16px. So NO gap on phones. The whole top row is packed.

So on landscape phones there's literally no horizontal free space in the top row. Confirmed by the harness passing with no overlaps.

Hmm! So the storm pill cannot go in the top row on phones.

Therefore: the storm indicator must go somewhere else. Options:
(a) Overlay it on the money panel (inside it), replacing/adding to the income line.
(b) Make it a small floating badge at the far top-left corner overlapping the PARTS sign.
(c) Keep it below the top bar but accept belt overlap (status quo, user unhappy).
(d) Put it at the top-center of the belt but as a **non-opaque** element? no.
(e) Put it in the belt's left "PARTS" area — the funnel? no.

Hmm (a) is actually clean: when a storm is active, show the storm status **inside the money panel** as a small chip/line. But the money panel already has 2 lines (money + income). We could overlay a small "⚡ STORM 4s" chip in the money panel's right portion (the panel is 400 wide; the money text uses up to ~250). Actually the panel has empty space on the right: coin at x+52, money text starting x+100, income at x+102. So the right ~120px of the panel (x mx+280..mx+400) is free. Put the chip at mx+330, y = panel center 58. Width ~130, height ~60. That fits inside the money panel! Nice and clean — the storm indicator becomes part of the HUD money cluster, never overlaps the belt.

Hmm, but is there enough room? Money "$10.5K" at size 52 in landscape starting at mx+100 = 350, could be ~200 wide → ends at 550. The panel ends at 650. So x 550..650 → 100 wide free. A chip of 100x56 at (600, 58)? Tight. And with big numbers like "$1.23M" it could be wider.

Alternatively put the storm chip **below the money panel**, overlapping the panel's bottom edge? no.

Hmm. Option (b): top-left corner. On landscape phones the top-left is where the money panel starts at x=250... wait no, mx = 250 in landscape always. So x 0..250 has the spawner art (which is visible over the background). Overlapping the spawner with a storm chip is visually acceptable? It'd look odd.

Hmm, wait. Actually, maybe reconsider: is the spawner really that tall? Let me look at the landscape storm screenshot again: at the top-left there's "PARTS" text on a small purple cylinder at y≈0-45, and below it the funnel mouth. The funnel's cone is at x≈40-200, y≈45-190? In the screenshot I see at top-left a purple trapezoid/cone from y≈35 to 190 (screen px 20-100 of 576 → logical 37-187). So yes, x 40..200, y 37..187.

So x 0..250 y 10..132 is occupied by spawner.

OK so realistically the only free "top bar" real estate is... none.

Let me reconsider (c) but smarter: keep the pill below the top bar, but **place it at a y where the belt has no parts**: parts only exist on the belt between the spawner and the recycler, i.e., x from ~200 to ~1850. And they're at y from beltY-120 to beltY. Above beltY-120 = 130 there are no parts EXCEPT during the fall. Parts fall from the spawner at (120,100) downward — actually parts spawn at the spawner mouth and drop onto the belt, so the fall happens around x≈120-200 only. Hmm, "parts spawn above at y - 150 and drop to the belt" — let me check Belt.ts spawn code.

From the summary: "parts spawn above at y-150 and drop to the belt". Let me look at the actual spawn code in Belt.ts to know the x of spawning. Probably at a random x across the belt? Let me read Belt.ts update/spawn.

Let me read the rest of Belt.ts.

If parts spawn at the spawner x and then move right along the belt, then the region y 100..130 above the belt is only occupied near x≈120. So placing the pill at y ~120 (just below the top bar bottom 132? no...). Hmm.

Let me just read Belt.ts's spawn logic.

Actually, let me reconsider the whole thing from a different angle: What if we keep the pill where it is (below the money panel, x 270..550) but move it UP so it overlaps the money panel? No.

What if we move the pill to the **right side**, below the control cluster, e.g., centered at x=1600, y=176? Parts travel there too (the belt spans full width up to 1850). Hmm, same issue.

OK, the fundamental truth: in landscape, the belt's airspace spans x 200..1850, y 100..250. Any floating pill in that band can overlap parts. The only safe zones are y<100 for x in 200..1850 (top bar band) — but that band is occupied by HUD buttons from 250..1900. And x<200 (spawner), x>1850 (recycle bin).

Wait: x>1850! The recycle bin is at x1-96 = 1824, y-26 = 224 origin (0.5, 84/300) scale 0.72 → art from y = 224 - 84*0.72=164 to 224 + 216*0.72=380. So x 1750..1900, y 164..380 is the recycle bin. Above it (y<164) is the top bar controls (settings at 1778..1900). So x 1750..1900, y 132..164 is a thin free strip. No.

Hmm what about y 0..? no.

OK, I'll go with putting the storm indicator **inside the money panel region**, i.e., as a compact chip that replaces the income line? No... 

Alternative: put the storm chip **to the left of the money panel**, at x = 250 - 90 = 160? That's spawner area.

Hmm, how about **directly overlapping the money panel's left icon area**? no.

New idea: Since the top row is packed, **extend the money panel vertically**? No.

New idea: Show the storm as a **ring/pulse around the money panel** + a small text. Meh.

New idea: **Put the storm countdown ON the belt itself** — e.g., render it in the belt's left-most area above the spawner? no.

Hmm, let me reconsider: is it acceptable to have the storm pill overlap the top bar's empty vertical gap between the top row and the belt (y 132..236) at a location where parts rarely are? Parts rest on the belt with their base at beltY=250, so their tops are at ~130-190 depending on part height. So a pill at y 141..211 WILL overlap part tops.

But we could **place the pill in the gap between the money panel's bottom (106) and y=140**, centered at y≈124, height 60 → spans 94..154. Overlaps the money panel (bottom 106) by 12px. Hmm.

What if we shrink the pill height to 48 and put it at y=120 → spans 96..144. Overlaps the money panel bottom by 10 and part tops (130+) by 14. Marginal.

Honestly, I think the cleanest is: **make the storm indicator part of the money panel**. Specifically: when a storm is active, the income text line becomes `+$X/s  ⚡STORM 4s` or we add a third mini-line. Actually there's a neater approach: place a compact storm chip *immediately to the right of the money panel*, i.e., at x 650..? no, boost is at 666.

Hmm hold on: boostX=666 on desktop. But if we shift... no.

OK alternative: put the storm chip in the **top-left corner but shifted right of the spawner**: x 210..250? too narrow.

Let me try yet another approach: **Reduce the money panel width** or **place the storm chip overlapping the money panel's right side**. The money panel spans 250..650. The money text for large values could be wide, but the income line is short. Actually, we could put the storm chip in the panel's bottom-right corner area, overlapping the panel background but not the text. From the screenshot, the money text "$10.5K" ends at x≈290/1024*1920=544, and the panel ends at 650. So x 544..650 is free but only 106 wide, y 20..100.

A storm chip of 100x52 at (598, 58): text "STORM 4s" at size 18 + icon 26 → ~100. Tight and would collide with wide money values ($1.23M at size 52 ≈ 230 wide → 350..580 → collides).

Risky.

Hmm, let me step back and think about what a game would normally do: show the event timer as a **progress bar / label near the top edge of the screen**, or as a **banner across the top of the belt**. 

Actually — what about showing it as a **thin strip along the very top of the belt** (i.e., ON the belt frame's upper border, spanning the belt width)? The belt frame's top border is at y 236..250ish; a 24px tall strip there would cover only the decorative frame top and parts' bottoms. Hmm, parts' bases sit at 250.

What about **above the belt at y 210-234** (a 24px strip) spanning, say, x 700..1220? Parts' tops for tall parts (heads ~60px, bodies ~90px, legs ~60px) — legs at 250-60=190. So the strip at 210..234 would overlap parts.

I think the least-bad and cleanest is: **put the event pill in the top bar, in the gap between the money panel and the boost button — by moving the boost button right**? No, no room.

Hmm, OK: how about making the storm indicator a **vertical tab on the left edge**, e.g., at x=30, y=560 (mid-left)? In landscape, the left edge below the top bar is where the FUSION LAB panel is (x 26..~700). So no.

Alright, what about the **bottom-right corner**? In landscape, the pods panel is at (width-PODS_W-26, 354). PODS_W? Probably ~830. So pods span x ~1064..1894, y 354..~1050. The bottom area is occupied.

Hmm hmm.

Let me reconsider: maybe the user's complaint is not that the pill overlaps parts per se, but that in their screenshot the pill was sitting right on the belt visually. Given the pill sits at y 141..211 and the belt *visual* (dark strip + frame) starts at 236, the pill is above the belt graphic. In their screenshot 5, the pill was above the belt and overlapping the blue creature that was floating above the belt... 

Actually WAIT. Look at the user's screenshot 5 again: the "STORM 4s" pill is at roughly y 105-160 (of 856) → logical 132-202. And there's a blue creature at x≈450,y≈180 → logical 540,227. Hmm. And the belt dark strip at y≈155-215 → logical 195-271. So the pill bottom 202 vs belt top 195 → the pill DOES overlap the belt's top edge. And the blue creature sits right behind the pill.

Given beltY=250 and frame top 236... in their screenshot the belt strip appears at logical 195-271 which suggests their logical... hmm, the screenshot is 1615x856? If the canvas is 1920x1080 scaled to fit 1615x856 → scale 0.79. Then beltY=250 → screen 197. ✓ matches (belt strip starts ~195). And the pill at logical y 141-211 → screen 111-167. The screenshot shows the pill at y≈110-165 ✓. And the belt frame top 236 → screen 186. So the pill (bottom 167 screen) is above the belt frame (186). But the blue creature at screen y 150-210 → logical 190-266 → it's a part on the belt. Its top at 190 logical is above the pill's bottom (211)? yes overlapping.

So indeed parts overlap the pill.

Decision: I'll move the event pill into the **top bar band** and, to make room, I'll **place it in the gap left of the money panel by shrinking it and shifting the spawner? No.**

Hmm, let me measure the actual free space in the top bar more carefully — maybe there IS room I'm missing. The top row in landscape desktop: money [250..650], boost [666..916], weekly [1048..1170], daily [1186..1486], upgrades [1502..1624], dex [1640..1762], settings [1778..1900]. Gaps: 916..1048 (132), 1170..1186 (16), 1486..1502 (16), 1624..1640, 1762..1778. And 650..666 (16).

So only one 132px gap. On phones, no gaps.

So: no room. Therefore the storm pill must overlap something.

Given that, the **best compromise**: place the event pill in the top-left region but position it so it overlaps the *spawner's decorative top* rather than the belt — i.e., at x ~ 140, y ~ 60, size ~230x60. It would overlap the "PARTS" sign and the spawner's cone top. Hmm, that's replacing one overlap with another.

OR: **Move the pill to overlap the top bar's money panel gap?** 

OR: simplest acceptable: **Make the pill small and place it just above the belt at the far LEFT, over the spawner area** (x 40..200, y 150..200)? The spawner cone is there.

Hmm, hmm.

Let me reconsider the problem completely differently: What if the STORM indicator appears as a **full-width thin banner at the very TOP of the screen (y 0..56)**, above everything? In landscape the top row is at y 10..132, so a banner at y 0..56 would overlap the top-row buttons. No.

What if the top row shifted down to make room for a 56px event strip at the top? Too invasive.

OK, final decision: I'll place the event pill **inside the money panel's top-right area** — no.

Hmm, wait. Actually, what about **overlapping the money panel itself, centered on the panel's lower edge**, styled as a chip that hangs off the bottom of the money panel? It'd cover the income text.

Ugh.

Let me look at this from the "what will look good" perspective. A common pattern: the event timer is displayed as a **small pill attached to the belt** — e.g., at the belt's left end, hanging below the belt into the fusion area? The area below the belt on the left is the FUSION LAB panel top. In landscape, the fusion panel starts at y=354. The belt bottom is 250+82=332. So there's a gap y 332..354 (22px). Too small.

What about **inside the belt frame itself**? The belt frame is 96 tall from y-14 to y+82 (236..332). The belt surface is at y-6..y+38 (244..288) and below it the decorative hazard stripes. Could we render the storm label ON the belt frame's lower decorative band (y 300..332)? That's the yellow hazard stripe area. A pill there spanning e.g. x 700..1220 centered at y=316 would cover the hazard stripes but not the parts (which sit above y 250). Actually parts sit on the belt surface at y-6..y+38 = 244..288, and rest with base at y=250. Parts are drawn ABOVE the belt (their base at 250). The frame region y 288..332 is decorative. So a pill at y 300..332 spanning part of the width would cover the decorative hazard band — looks intentional? Hmm, it'd cover the "roller" area maybe.

Hmm, but that band is quite short (32px) and at the bottom of the belt.

Honestly, maybe I'm overthinking. Let me look at it from the perspective: "the STORM pill blocks the conveyor" — maybe the simplest fix the user expects: **move the storm pill UP into the empty top-left/left area so it's clearly not on the belt**. Given the spawner is there, maybe that's fine — the spawner is a machine, and a UI pill over it is less objectionable than over the belt/parts.

Hmm, but actually, maybe an even better idea: **put the pill at the top-left, but only 90-110 wide and taller? No.

Hmm, let me reconsider — is the pill really needed as a floating element? Alternative: show the storm state by **tinting the screen** (already done via stormOverlay) **plus** the banner ("MUTATION STORM! 3x MUTATIONS" already shown). The persistent countdown pill is the only thing needing a home.

Given the top-left corner has the "PARTS" sign which is decorative, I'll place the pill **directly under the money panel, but at a smaller height and positioned to minimize collision**, AND additionally reduce the visual weight. Hmm no, that's status quo.

Let me just check: what if I put the pill at the **top-left corner, replacing the area above the spawner**: center (140, 44), size 240x56 → spans x 20..260, y 16..72. This overlaps the "PARTS" sign (at ~(128,21), size ~? "PARTS" text drawn at texture (120,97) font ~? and the sign box). Overlapping/replacing the PARTS sign is actually... the PARTS sign is a static label above the spawner. Covering it for 4 seconds during a storm is totally fine! And it's far from the belt and from parts (the spawner's cone is below).

Hmm, but on landscape phones, x 0..250 at top: same. And the money panel starts at x=250, so no overlap with money. 

But wait — is the PARTS sign within x 0..250? The sign is at world x ~128 with width maybe 100 → x 78..178 ✓ inside 0..250. And y 5..45. Our pill y 16..72 → overlaps the sign.

So the pill would sit ON the PARTS sign. For 4 seconds. Acceptable? It hides a decorative label. I think it's fine, but slightly awkward.

Alternatively place the pill to the LEFT of the money panel but BELOW the PARTS sign: center (150, 110), size 260x64 → spans x 20..280 → overlaps the money panel (starts 250) by 30. Hmm.

Or center (135, 105), size 240x58 → x 15..255 → overlaps money panel edge by 5. y 76..134. Overlaps the spawner cone top (y≥84) — the cone at x 40..200. So the pill would cover the cone's upper part. Meh.

Hmm OK. Honestly, maybe the truly cleanest is: **hide/move nothing; instead render the storm indicator as an overlay attached to the top edge of the belt, centered horizontally, but make it a slim "event ribbon"** — no.

Let me reconsider ONE more option: **put the storm pill in the bottom-left/bottom-center of the screen in landscape** — the area below the FUSION LAB panel. In landscape, fusionPos = [26, 354]. FUSION_H? The panel's height. If the panel bottom is at ~1000, the region y 1000..1080 might be free. A pill at (300, 1050)? Hmm, in the storm screenshot the fusion panel extends to the bottom of the screen. So no.

Alright, decision made: **place the event pill in the top bar, overlapping the money panel's right side is bad; overlapping PARTS sign is OK.** I'll place it at the top-left corner, above the spawner, sized to fit within x < 250.

Actually hold on, let me reconsider a much more elegant option: **show the event countdown inside the belt area but as part of the belt's own art — i.e., a small LED-style label on the left of the belt frame**? No.

OK, another elegant option that avoids all overlap: **merge the storm indicator into the money panel by replacing the income line while the storm is active.** E.g., income line shows `+$72/s` normally; during a storm it shows `⚡STORM 4s  x3 MUT`. Hmm, but the user still wants to see income.

Alternatively add a THIRD line to the money panel? The panel is 96 tall with money at y=44 and income at y=84. Adding a line would need more height.

What about making the money panel taller and putting the storm chip inside? That changes the HUD look.

You know what, I'll go with the **top-left corner pill**, sized to fit x<250 and positioned to minimize oddness. Let me position it at center (132, 52), size 236x58 → x 14..250, y 23..81. It sits over the PARTS sign and the very top of the spawner. For 4 seconds it's fine.

Hmm, but hold on — in **portrait**, the current pill is at ey=196 in the gap between the 2nd row controls. Portrait belt at 330, top row at y=rb/2+10 (rb≈132-148 → y≈76-84), second row dailyY = y+bh+12 ≈ 224-244. So the second row bottom is at ~318 (244+74) → very close to belt top 316! Hmm. And the pill at y=196 spans 161..231 → overlaps the second row (170..318)? The daily button spans x mx..mx+dailyW (20..364). The lab button at width-20-rb/2. And the pill is centered in the gap between gapStart and labX-rb/2. gapStart = boostX + bw/2 (portrait boost at dailyX+dailyW/2+24+bw/2). Hmm. So the pill is in the gap horizontally between the boost button and the lab button, at y=196 which is between the two rows? No — y=196 is within the second row band (170..318). So the pill sits in the horizontal gap of the second row. OK, that works for portrait. But is the portrait pill also overlapping the belt? y 161..231, belt top 316. No. Good. So portrait is fine.

So only landscape needs a change.

Let me now also double check: does the landscape pill overlap the boost/daily buttons? Pill x 270..550, y 141..211. Boost is at 666..916 y 10..132. No overlap. Daily 1186..1486. No. So the pill only overlaps belt/parts.

Alright: **landscape: move the pill to the top-left corner above the spawner**, i.e., ex = 132, ey = 52, pillW = 236, pillH = 58.

Hmm, wait. But then, is there a conflict with the PARTS sign that makes it look broken? Let me check the actual sign position more precisely by rendering. Let me just do it and screenshot.

Hmm, alternatively — actually, let me reconsider putting it at the top-left but BELOW the top bar's buttons... there are no buttons there (money panel starts at x=250). The top-left corner region x 0..250, y 10..132 is *entirely* spawner sign + background. So placing the pill at (132, 71) — vertically aligned with the top row — spans y 42..100. That's right in the top bar band, visually consistent with other HUD chips. It overlaps the PARTS sign (y 5..45) by ~3px at the top. 

I'll do ex = 130, ey = 71, pillW = 236, pillH = 62 → x 12..248, y 40..102. Overlaps money panel? No (money starts 250). Overlaps PARTS sign slightly (sign bottom ~45 → 5px). Fine.

Hmm, but the sign might be at y 5..45 and pill top at 40 → 5px overlap. Acceptable. Or make pillH=56 → y 43..99. 

Let me go with pillW 240, pillH 60, ex 130, ey 72 → x 10..250, y 42..102.

Hmm, x max 250 exactly touches the money panel's left edge at 250. Make pillW=232 → x 14..246. 

OK let's do: landscape pillW = 232, ex = 130, ey = 72, and pill height 60 (currently the panelTex is 70 tall). I'll add a `pillH` variable.

But the eventText is at x=29 relative to the pill center with size 24; and the icon at -pillW/2+34. With pillW=232: icon at -82, text at +29 → text spans maybe -30..90 → within ±116 ✓. But "STORM 4s" at size 24 ≈ 110 wide centered at 29 → -26..84 ✓ fits.

Hmm, actually the text starts at x=29 and is centered → for "STORM 4s" (8 chars * ~13 = 104) → 29±52 = -23..81 ✓.

Good, and the icon at -82 with scale 0.5 → 50 wide → -107..-57 ✓.

Now, in portrait keep as-is.

Hmm, but hold on: in landscape, is there anything at x 14..246, y 42..102 from the background art? Just wall. Good.

Now, one more consideration: the user might also see the pill in portrait. Portrait is fine.

OK, moving on.

**Now (d) ORDERS tab fix:**
Rewrite `orderCard` to use card-relative coords, and adjust the landscape layout so 4 cards fit.

Also `ordersTab` in landscape: cw=1320, ch=182, y0=196 → 4 cards end at 972 > 900. Fix: compute ch to fit:
```ts
const list = st.orders();
const top = portrait ? 216 : 190;   // header at 176/168
const bottomPad = portrait ? 24 : 20;
const gap = 16;
const ch = portrait ? 300 : Math.min(182, (this.h - top - bottomPad - (list.length - 1) * gap) / list.length);
```
For landscape: (900 - 190 - 20 - 3*16)/4 = (900-190-20-48)/4 = 642/4 = 160.5 → 160.
For portrait: 300 (fits).

Then the content inside the card must fit ch=160: 
- face center at ch/2 = 80
- name at 34, title at 64, orderText at 96, state at 128? With button 108 tall centered at 80 → 26..134. Hmm, the button is big (108) relative to ch=160. Reduce the landscape button to h=88 → center 80 → 36..124. And w=300.

Let me define for landscape: name y=32, title y=60, orderText y=92, state y=124. And the customer face at (100, ch/2)=(100,80) with radius 48.

Hmm, the button at x = cw - 170 = 1320-170 = 1150 (relative), w=300 → 1000..1300; card width 1320 → fine. Text wrap = cw - 500 = 820 starting at tx=190 → 190..1010. Button starts at 1000 → 10px overlap. Reduce wrap to cw - 540 = 780 → 190..970 ✓.

Let me now write the new orderCard with all coords relative. Also `customerFace` — let me check its signature: `customerFace(scene, x, y, color, size)` returns a container positioned at (x,y)? Then `.list.forEach(g => card.add(g))` — I need to change this. Let me read customerFace.

Let me grep for `function customerFace` and `function orderText`.

Let me read modals.ts around the helpers (top of file).

Let me read modals.ts lines 1-160.

I'll continue the diagnosis, reading the remaining code I need before applying fixes.

Now I have the banner code. The banner is at `y = 420` portrait / `330` landscape. beltY = 330 portrait / 250 landscape. `showBanner` container is at `(width/2, y)` with `panelTex(this, w, 100, 'glass')` — so it spans y 370…470 portrait, 280…380 landscape. That is way below the belt (beltY=250 landscape, frame top 236; banner spans 280…380 → overlapping the belt region heavily in landscape!). In portrait beltY=330, frame top 316; banner spans 370…470 → below the belt, into the play area.

Wait, the user says "there is text storm it blocks the conveyor". Let me look at the screenshots. The 5th screenshot shows the STORM pill at top-left (STORM 4s) — that's the event pill, sitting near the belt at y≈154 in a 1600x900 screenshot? Actually the screenshot is 1600x900, landscape. Hmm the pill "STORM 4s" appears at around x=330, y=155. The belt is at y≈200-260. So the pill is above the belt. Actually looking at the image, the pill overlaps the conveyor? The conveyor top is at ~185. The pill bottom is ~178. Close.

Hmm. But the banner is at y=330 landscape with height 100 → 280…380. That's definitely over the conveyor (belt surface 250, frame 236…332). So the banner covers the conveyor. Yes! The "MUTATION STORM! 3x MUTATIONS" banner at y=330 in landscape sits right on the belt.

Wait but actually the banner is a glass panel that fades in 300ms and stays 1600ms then fades out. It appears over the conveyor. The user complains it "blocks the conveyor".

Actually let's reconsider: in portrait, banner y=420 → 370…470, belt at 330, belt frame 316…412. So the banner overlaps the belt bottom region. Hmm.

So fix (b): move the banner up above the belt. In landscape, beltY=250, belt frame top 236, spawner art rises to beltY-166=84. But the HUD occupies the top. Let's see: landscape HUD `y = max(68, bh/2+10)`; bh = max(122, minBox). Let me think about where to place the banner so it doesn't block the belt.

Option: place the banner just above the belt: landscape belt frame top = 236 → banner (height 100) centered at 236-50-16 = 170. But the HUD controls are there (round buttons at y≈68+... height 122 → 7…129; daily pill at dailyX, y ≈ same). Actually top row bottom ≈ 129. So banner at y=170 spans 120…220 → overlaps HUD bottom slightly (129) but not the belt. Hmm, tight.

Alternatively, since the banner is transient (2.2s) and meant to be celebratory, maybe better to place it centered on screen but below the belt? Actually "blocks the conveyor" — the issue is it covers the belt where parts travel. 

Hmm, let me reconsider. Actually let me re-read the user's words: "also there is text storm it blocks the conveyor". "text storm" = "MUTATION STORM" text. So the banner text. It blocks the conveyor.

Where to move it? The belt spans full width at beltY. Above the belt there's the HUD top area and the space between HUD and belt where parts (spawner) rise. Actually parts travel ON the belt surface. If the banner is above the belt it won't block parts on the belt.

But actually, maybe the simplest robust fix: place the banner BELOW the belt / over the panels area? In portrait, the panel area starts around y=430 (FUSION LAB). Banner at 420 portrait already is below the belt but overlapping the top of the panels. Hmm.

Hmm, let me look at the actual screenshots provided. Screenshot 5 (1600x900 landscape): there's a "STORM 4s" pill but no banner (because _tmp-shots bypassed). Screenshot 5 shows the pill at top-left overlapping... the pill is at around (330,155) and the conveyor at y~200. The pill bottom edge ~178 vs belt frame top ~185. OK clear.

Wait, but in the screenshot the pill looks like it's right at the belt's top edge near the "2x CASH" button. Actually I see "STORM 4s" pill just below the 2x CASH button, above the belt. Looks acceptable-ish.

Hmm. So which "text storm" blocks the conveyor? Given the screenshots attached are the ones I generated, and the pill looks okay in landscape... Let me reconsider portrait: portrait pill at ey=196, pillW=70 tall → 161…231. Portrait beltY=330, frame top 316. OK clear.

Hmm, but the pill for portrait is placed in the "gap" between lab button and rb. Wait maybe the issue is the pill in portrait overlaps the second-row controls.

Hold on. Actually, wait. Let me reconsider: the screenshots attached to the user message are the ones I produced in the previous session? The summary says the screenshots show tutorial steps etc. The attached images: 1) tutorial step 2 (FUSE, side) — SKIP overlaps text "FUSE button" — yes! image 2 shows "Perfect! Now smash that FUSE button to stitch them together!" with SKIP covering "button". 3) tutorial step 3 (top) — bubble at top overlapping the reveal modal title. 4) tutorial step 4 — "Cash rolls in by itself. Keep fu..." clipped by SKIP. 5) landscape storm pill.

So there are 4 attached images (or 5). The user's complaint about "text storm blocks the conveyor" — in image 5 the "STORM 4s" pill is above the belt, but maybe partially. Hmm, but also there's the `banner`.

Actually, I realize the screenshots: image 1 is portrait-ish? No, all are 1600x900 landscape it seems (1600 wide, 900 tall). Yes all 5 are 1600x900 → landscape.

In image 1 (landscape, tutorial step 1 side): bubble at right, y around 700? Actually the bubble appears at center-right around y=600. The text "Tap parts on the conveyor..." with SKIP top-right overlapping "conveyor" partially? It says "Tap parts on the conveyor t..." clipped.

OK regardless. Let me now decide the fixes.

Given time constraints, let me be efficient and focused. I'll read Tutorial.ts show() and the relevant modals sections, then apply fixes.

Let me plan the four fixes concretely.

### Fix (a): Tutorial speech bubble

Need to read Tutorial.ts. Let me read it fully.

### Fix (b): STORM banner

Move banner above the belt. In `showBanner`, `y = portrait ? 420 : 330` → beltY is 330 portrait / 250 landscape; belt frame top = beltY-14. We want banner bottom above belt frame top. Banner height 100, so center y ≤ beltY - 14 - 50 - 12 = beltY - 76. Portrait: 330-76 = 254. Landscape: 250-76 = 174.

But landscape HUD bottom is ~129 (round controls) and daily pill at y≈68 with height ~122 → bottom 129. So banner at 174 spans 124…224. Slight overlap with HUD bottom (129) — 5px. Acceptable? Might look cluttered.

Hmm. Alternatively, maybe better: put the banner in the area between belt and panels (below the belt) — no, that would block the panels/fusion lab which is where the player interacts. Actually the belt is the "action" zone during events; parts travel there. Blocking the belt is bad.

Actually, wait. During a STORM event, mutant parts spawn on the belt more often. The banner blocks them for 2.2s. Not catastrophic but the user complained. Moving it above the belt is right.

Let's compute landscape more carefully. The HUD: `mx = 250` (landscape), `mw=400`. Round controls at right from `x = width-20`, y = max(68, bh/2+10). bh = max(122, minBox) where minBox = cssTarget(scene, 46)? Let me recall: "rb = bh = portrait ? clamp(minBox,132,148) : max(122,minBox)". minBox likely = cssTarget(scene, 52?) Actually earlier: "rb = bh = ... minBox". Let me just read Hud.ts to be safe? I already read it fully per summary but content not restored. Let me read the relevant part of Hud.ts and Tutorial.ts.

Actually, I should minimize churn. Let me read Tutorial.ts and Hud.ts (relevant) and modals.ts sections.

Let me do parallel reads: Tutorial.ts full, Hud.ts full, modals.ts 600-1000 (DexModal + CollectionDetailModal).

modals.ts 600-1000 might be large but let's try. Actually 400 lines ~ 20KB, fine.

Let me go.

Now I have good context. Let me look at the screenshots again to precisely understand the four bugs.

Screenshot 1: landscape tutorial step 1 ("side"). The bubble is large, at right side, y ~ 700? Actually text bubble spans roughly x 890…1560, y 480…660. Text "Tap parts on the conveyor t..." — clipped at right by SKIP. Yes.

Screenshot 2: landscape tutorial step 2 ("side"): "Perfect! Now smash that FUSE button to stitch them together!" with SKIP overlapping "button"/"FUSE". Yes.

Screenshot 3: landscape tutorial step 3 ("top"): bubble at top, covering the RevealModal title. The bubble is at y=140 with bh=240 → spans 20…260 portrait; text at -40 → y=100. Actually the screenshot shows bubble overlapping the reveal modal's title area and the "!" badge. The text is fully readable but the bubble covers the modal title. Hmm, that's "the button blocks the text"? The user said "in the tutorial the button blocks the text". In screenshot 3, the bubble's SKIP button is at top-right covering... nothing? Actually it covers the reveal modal title "SIR NIBSWORTH"? No.

Actually in screenshot 3, the bubble covers the top of the RevealModal including part of its title. And the SKIP is over the bubble's own area but text is fine.

Screenshot 4: tutorial step 4 ("side"): "Cash rolls in by itself. Keep fu..." — clipped by SKIP, and "GOT IT!" button below. Yes, SKIP overlaps the first line.

So the primary issue: SKIP button overlaps wrapped text. Fix: reserve horizontal space for SKIP, i.e., make the text wrap narrower and/or shift text left, and reserve vertical space at top.

Design approach for the bubble layout: use a proper layout where:
- Mascot at left.
- Text area: x from `-bw/2 + 170` (right of mascot) to `bw/2 - 24`, and vertical from top `-bh/2 + 24` to `bh/2 - bottom area`.
- SKIP button in the top-right corner *outside* the text column? With bw=760 and mascot 80px + text... the text needs width. 

Actually simplest robust fix: put SKIP in the top-right corner and start the text *below* the SKIP row when the bubble is small, OR narrow the wrap to exclude the SKIP column.

Let me compute for landscape: bw=760, bh=300 (with button) / 210 (no button).
- Mascot at x=-300, width ~ 0.36 * something. CreatureView totalHeight maybe ~ 300? scale 0.36 → ~108 tall, width ~90. So mascot occupies x -350…-250 roughly.
- Text origin 0.5 at x=40, wrap = bw-220 = 540 → spans x -230…310.
- SKIP at x = bw/2 - 110 = 270, w=180 → spans x 180…360, y = -bh/2 + 52 = -98 (bh=300) → spans y -130…-66.

Text top depends on number of lines. Text is vertically centered at -40. With 3 lines at size 30 + lineSpacing 6 → each line ~36-42px, 3 lines ≈ 120 → spans -100…20. So text top -100 vs SKIP spans -130…-66 → overlap region y -100…-66 and x 180…310 → yes overlap.

Better layout: make the bubble taller when needed and left-align the text block with a top anchor, positioning SKIP above the text.

Let me redesign: 
- Reserve a header row at the top of the bubble for SKIP (height `skipH = portrait ? 84 : 64` plus padding). Text starts below it.
- Text: `setOrigin(0, 0)` at x = `-bw/2 + 170` (just right of mascot), y = top of reserved area.
- Wrap = width available: from text left to `bw/2 - 24` → `bw - 170 - 24 = bw - 194`.
- Mascot positioned at bottom-left or vertically centered relative to the text.

Hmm, but the mascot is currently at `(-bw/2 + 80, bh/2 - 26)` which is bottom-left.

Let me restructure the bubble layout properly:

```
const padL = -bw/2;
const skipH = portrait ? 92 : 72;        // reserved header when s>=1
const top = -bh/2 + 20;
let textTop = top;
if (s >= 1) {
  // SKIP button in the top-right, text starts below it
  const sk = new Button(scene, bw/2 - (portrait?140:110), top + skipH/2, {...});
  this.bubble.add(sk);
  textTop = top + skipH + 8;
}
const textLeft = padL + (portrait ? 190 : 172);  // right of mascot
const textW = bw/2 - 24 - textLeft;
this.text = txt(scene, textLeft, textTop, label, { size, ..., wrap: textW, ... }).setOrigin(0,0);
```

Wait but for a step with a button (step 0 "LET'S GO!" center, step 4 "GOT IT!"), the button is at bottom `bh/2 - 78`. And the text needs space above it. Also for step 0 (center, no skip) bh=330, and text is fine.

But there's a subtlety: the bubble height bh is fixed. If we anchor the text to top and it grows, it may collide with the bottom button. Let's size: landscape bh=300 with button; text region from textTop (~ -150+20+72+8 = -50) down to button top. Button at y = bh/2 - 66 = 84, h=84 → spans 42…126. So text region -50…42 = 92px tall for up to 3 lines at 30px ≈ 126px → overflow.

Hmm. So with a button present we need more height or smaller text. Options: increase bh when there's a button, and reduce text size a bit. Actually currently text is centered at -40 which is roughly the same region (top -100 to 20). So it already overlaps the button region? Button spans y 42…126 (landscape, bh=300, at bh/2-66=84, h=84 → 42…126). Text bottom 20 < 42. OK fine.

So text occupies -100…20 in the current layout for a 3-line message; the button occupies 42…126. So there is room. The problem is only the SKIP at top-right overlapping the text's top-right corner.

So the minimal, clean fix: place SKIP in the top-right and shorten the text wrap so the text never goes under SKIP, plus anchor text top so we have deterministic geometry. But actually if text is vertically centered and narrow enough, it can pass under SKIP vertically without overlapping horizontally.

Simplest: reduce the text wrap width so the text column's right edge is left of the SKIP's left edge. SKIP left edge (landscape) = bw/2 - 110 - 90 = 380-110-90 = 180. Hmm, with text origin 0.5 and wrap W, right edge = 40 + W/2. For right edge ≤ 170: W ≤ 260. That's too narrow (3-4 lines of text at 30px would be ~ 6-8 lines).

Alternative: shift the whole text column left and make it narrower: text centered at x = -60 with wrap = 440 → right edge = 160 < 180. But then left edge = -280, which is under the mascot (mascot at -300). Hmm, mascot occupies x -350…-250, y around bh/2-26=124 (bottom-left). Text vertical center -40; mascot at y 124 — they don't overlap vertically much. Actually mascot spans y ~124-54=70 … 178. Text spans -100…20. So no vertical overlap. Good, text can extend left over the mascot's x range since they're at different heights.

But wait, in the screenshots the mascot appears at the left, vertically centered-ish. Screenshot 2: mascot head at y~470-660, bubble spans 480…660. So mascot is vertically centered in the bubble. Hmm for bh=210 landscape, mascot at y = bh/2-26 = 79 relative to center → bubble center at 590 → 669. Hmm.

Screenshot 2 bubble: y from ~478 to ~660 → center 569, bh≈182?? Hmm not exactly. Never mind.

OK let me take the cleaner approach: reserve a top row for SKIP and put the text below it, and increase bh accordingly so the content fits. Since bh is a layout constant we control, we can compute:

For s>=1 (skip present):
- headerH = portrait?96:76
- contentH = bh - headerH
- text at top-left of content area, left-aligned, wrap = available width.

And the button (if present) at the bottom.

Let me define per-step target heights:
- portrait: with button → 360 (was 330); no button → 300 (was 240).
- landscape: with button → 300; no button → 220.

Hmm, for step 1 (landscape, side, no button, 3-line text) currently bh=210. With header 76 + text 3 lines (~126 incl line spacing) = 202 + padding → need ~230. Let's set no-button bh landscape to 236, portrait to 300.

Actually let me just compute text height dynamically? Phaser Text height is available after creation. But then positioning the bubble depends on height... we can measure `this.text.height` and recenter. That's doable but adds complexity.

Alternative simpler and reliable: keep the vertical-center text but move SKIP to the *top-right corner* and make the text wrap so that it never reaches the SKIP's horizontal band. To do that, use a *left-aligned* text block that starts right of the mascot and ends before SKIP's left edge... but as computed, that's only ~260px wide in landscape which is too narrow.

Hmm, what if we move SKIP OUTSIDE the bubble, floating above its top-right corner? That's a common pattern (skip button in corner of screen). E.g., SKIP at the top-right of the *screen*, away from the bubble. That completely solves the overlap! The bubble stays as-is, and SKIP becomes a screen-corner button.

But the bubble layer is at depth 1900; SKIP should be part of the same layer so it hides with the tutorial. We can add SKIP to `this.layer` instead of `this.bubble`, positioned at screen coords (width - 100, ...). But then `where: 'top'` bubbles (step 3) would collide with a top-right SKIP? Bubble is centered x=width/2 with bw=760 → spans center±380. Screen width landscape 1920 → bubble 580…1340. SKIP at screen x 1920-110=1810 → far right. No collision. Portrait width 1080: bubble bw=960 → 60…1020; SKIP at 1080-140=940, w=240 → 820…1060 → overlaps bubble top-right (bubble spans to 1020). Hmm, and step 3 portrait bubble is at y=210, bh=240 → 90…330. SKIP at top y=... 

Place SKIP at bottom-right of screen instead? In portrait, the bottom area is the Fusion Lab + pods. Hmm.

Alternatively: put SKIP in the top-left corner of the screen. Portrait bubble at where:'top' is centered 60…1020 so a top-left SKIP at 20…260 overlaps.

Hmm. Let's think differently: For `where:'top'` the bubble is at the top; for `where:'side'` the bubble is on the right side (landscape) or bottom (portrait). A SKIP at top-right of the screen works for all except portrait top bubble.

OK, cleanest: keep SKIP inside the bubble but give the bubble a dedicated header row and place the text *below* it. This means the bubble grows taller. Since the bubble is positioned by center, growing taller means it extends both up and down — for `where:'top'` we'd need to keep its top at the same place.

Let me just do it properly with explicit layout, computing the height from content:

Restructure `show()`:
1. Compute `portrait`.
2. Define paddings and font sizes.
3. Create the text at a temp position, measure `text.width/height` after setting wrap.
4. Compute needed bubble height.
5. Position bubble so it fits: for 'top', anchor top at a fixed y; for 'side', anchor center or bottom.

That's more code but robust. Hmm, "avoid over-engineering". But the bug is a layout bug; a proper layout is the fix.

Let me write a simpler deterministic layout:

```
const pad = portrait ? 28 : 22;
const fontSize = portrait ? 36 : 29;
const skipPadH = portrait ? 92 : 74;      // header for SKIP
const hasSkip = s >= 1;
const btnH = def.button ? (portrait ? 104 : 84) : 0;
const btnGap = portrait ? 18 : 14;

// text area
const textLeft = -bw/2 + (portrait ? 176 : 160);
const textRight = bw/2 - pad;
const wrap = textRight - textLeft;

// build text (top-left anchored)
this.text = txt(scene, textLeft, 0, label, {size: fontSize, ..., wrap, lineSpacing: portrait?8:6}).setOrigin(0,0);

// measure
const textH = this.text.height;
const contentH = textH;
const bodyH = Math.max(contentH, portrait ? 150 : 130);  // at least mascot height
const totalH = pad + (hasSkip ? skipPadH : 0) + bodyH + (def.button ? btnGap + btnH : 0) + pad;
```

Then set `bh = totalH` (rounded). But bh is used for the panel texture and positioning — we can compute before creating bg. But we need text height before creating bg... Phaser Text height is computed on creation, so create the text first (invisible position), measure, then create bg and add text with final position. Order of adding affects z-order: we want bg first. We can create text, then `this.bubble.addAt(bg, 0)`? Simpler: create bg after measuring but add both to container via `this.bubble.add([bg, ...])`? Order within container: we can use `bringToTop`.

Actually simplest: create text objects first (they're added to the scene, then moved into the bubble container). We can add them in the right order afterwards: `this.bubble.add(bg)` then `this.bubble.add(text)` — but text was created before bg. Adding order determines depth within the container (later = on top). So create bg, then add text. Creation order doesn't matter, only add order.

So:
```
const label = ...;
this.text = txt(this.scene, 0, 0, label, {...}).setOrigin(0,0);
const textH = this.text.height;
// compute bh
const bh = ...;
const bg = ...panelTex(bw, bh, 'light');
this.bubble.add(bg);
this.bubble.add(this.text);
this.text.setPosition(textLeft, yText);
```

Wait — but `txt()` with default origin 0.5; setOrigin(0,0) after. Fine.

Hmm, but the current code uses `wrap: bw - 220` with origin 0.5 centered at x=40. Changing to left-aligned is fine.

Now the height changes dynamically; the bubble's y position (`by`) must be computed to keep it in a good place. Currently:
- side landscape: by = 700 (fixed). If bh grows to ~320, bubble spans 540…860. Screen height 1080. Fine.
- side portrait: by = height - bh/2 - 300. With dynamic bh this keeps the bottom at height-300. Good.
- top portrait: by = 210 → with taller bubble it extends down more. bh ~ 300 → 60…360. The step-3 text is 2 lines. Let's see.
- top landscape: by = 140 → bh=~300 → -10…290. Slightly off top. Should anchor top at 20: by = 20 + bh/2.

Let me set for 'top': `by = (portrait ? 190 : 24) + bh/2`? For portrait currently 210. Portrait screen 1920 tall; bubble top at 210-120=90. Let's instead anchor: `by = margin + bh/2` with margin portrait 100, landscape 20.

Hmm, but portrait step 3 bubble overlapping the RevealModal title is a separate concern — the reveal modal is centered, the bubble is at top. In portrait, the reveal modal window is at canvas center with height maybe 1040; top at 960-520=440. Bubble bottom = 100+bh ≈ 400 < 440. OK fine.

Alright. Also the mascot: currently at `(-bw/2 + 80, bh/2 - 26)` (bottom-left). With dynamic bh it stays bottom-left. Text is left-aligned starting at `-bw/2 + 176` which is right of the mascot. But if text is short (1 line) and vertically at top... Let's vertically center the text block in the body region instead? Simpler: place the text block vertically centered within the body area, and mascot bottom-left. Ehh.

Hmm, let me reconsider — maybe I'm overcomplicating. Let me reconsider a *minimal* fix that solves "button blocks the text":

Minimal fix: For s>=1, place SKIP at the top-right and give the text a top-anchored position starting below the SKIP row, wrapping to the full available width (from right of mascot to right edge minus padding). Raise bh a bit to accommodate.

Concretely (landscape, bh 300 with button / 210 without):
```
const topY = -bh/2 + (portrait ? 22 : 16);
if (s >= 1) {
  const skH = portrait ? 84 : 64;
  const sk = new Button(this.scene, bw/2 - (portrait?140:110), topY + skH/2, {...});
  this.bubble.add(sk);
  textTop = topY + skH + (portrait?10:6);
} else textTop = topY;
```
And text left-aligned at `x = -bw/2 + (portrait?180:168)`, wrap = `bw - (portrait?180:168) - 26`.

Compute wrap: landscape bw=760 → 760-168-26 = 566. Text 3 lines at 29px → about 3-4 lines → height ~ 4*36 = 144. From textTop = -150+16+64+6 = -64 → bottom = 80. Button top = 84-42 = 42 (bh=300, y=bh/2-66=84, h=84 → 42…126). Collision! Text bottom 80 > 42.

So the button would collide. Need to shrink text or grow bubble. Currently text size landscape 30 with the button, and currently bh=300, so let's increase bh for button steps: landscape 340, portrait 380.

Let's recompute landscape step 4 with bh=340: topY = -170+16 = -154; skip row -154…-90; textTop = -84; text 4 lines*36=144 → bottom 60. Button at y = bh/2 - 66 = 170-66 = 104, h=84 → 62…146. Text bottom 60 < 62. Just barely OK. Make bh=360 for margin → topY=-164, textTop=-94, bottom 50; button 114±42 = 72…156. Gap 22. Good.

Portrait step 4: bw=960, text size 38. Text "Cash rolls in by itself. Keep fusing, fill your pods and spend cash in the SHOP. Rarer parts and mutations earn way more!" (portrait replaces buy UPGRADES → spend cash in the SHOP). wrap = 960-180-26 = 754. At size 38, ~ chars per line ≈ 754 / (38*0.55) ≈ 36 chars. Text length ~ 120 chars → ~4 lines. 4 lines * (38*1.1 + 8) ≈ 4*50 = 200 tall.

bh portrait with button = 380: topY=-190+22=-168; skip 84 → textTop = -168+84+10 = -74; bottom = 126. Button at y = 190-78=112, h=104 → 60…164. Collision (126 > 60).

Need bigger. bh=460: topY = -230+22 = -208; textTop = -114; bottom = 86. Button y = 230-78 = 152 → 100…204. Gap 14. OK-ish. Let's use bh=480 → topY=-218, textTop=-124, bottom=76, button y=162 → 110…214, gap 34. Good.

Portrait step 1 (no button, 3-line text "Tap parts on the conveyor to grab them. You need a HEAD, a BODY and some LEGS."): 90 chars, wrap 754 → ~3 lines → ~150 tall. bh = 22 + 84 + 10 + 150 + 22 ≈ 290. Set portrait no-button bh = 300. textTop = -150+22+84+10 = -34, bottom = 116; bubble bottom = 150-22=128. OK.

Landscape step 1 (no button): bw=760, size 29, wrap 566, text ~90 chars → ~3 lines? chars/line ≈ 566/(29*0.55)=35 → 3 lines → 3*38=114. bh = 16+64+6+114+16 = 216. Set landscape no-button bh = 230. textTop = -115+16+64+6 = -29, bottom 85; bubble bottom 115-16=99. OK.

Step 2 landscape: "Perfect! Now smash that FUSE button to stitch them together!" 58 chars → 2 lines. fine.

Step 0 (button, no skip, center): "Welcome to your new FREAK FACTORY, Doctor! Let's build your very first creature." 81 chars. Landscape: wrap 566 → 3 lines → 114. bh = 16 + 0 + 114 + 14 + 84 + 16 = 244. Current is 300. Portrait: 81 chars wrap 754 size 38 → ~3 lines → 150; bh = 22+150+18+104+22 = 316. Current 330. OK.

Hmm, but if text height varies the bubble size varies. Using a formula-based bh is fine. But I'd rather compute bh from the measured text height so it's always correct:

```
const textTop = ...;  // depends on bh which depends on textH: circular
```
Break the circularity: bh = pad + headerH + textH + (buttonGap + btnH) + pad. textTop computed from that. Good, no circularity since textTop doesn't affect textH (wrap width is independent of bh). 

So:
```
const textW = bw - (portrait?180:168) - 26;
this.text = txt(scene, 0, 0, label, {size, wrap: textW, ...}).setOrigin(0,0);
const textH = this.text.height;
const head = s>=1 ? (portrait?104:78) : 0;
const foot = def.button ? (portrait?122:98) : 0;
const bh = Math.round((portrait?30:22) + head + textH + foot + (portrait?30:22));
```
Where head includes the skip button height + gap, foot includes button height + gap.

head portrait = 84 (button h) + 20 gap = 104. landscape = 64 + 14 = 78.
foot portrait = 104 + 18 = 122. landscape = 84 + 14 = 98.

Then:
- pad top/bottom = portrait 30 / 22.
- skip button center y = -bh/2 + pad + (portrait?84:64)/2.
- textTop = -bh/2 + pad + head.
- button center y = bh/2 - pad - (portrait?104:84)/2.

Also mascot: bottom-left, `(-bw/2 + 80, bh/2 - 26)`. With the text now left-aligned starting at -bw/2+180, mascot at -bw/2+80 with width ~90 → spans -bw/2+35 … -bw/2+125. Text starts at -bw/2+180. No overlap horizontally. Good. And vertically mascot is at bottom, text at top — fine.

But wait: does the mascot vertically overlap the button? Button (portrait) at y = bh/2 - 30 - 52 = bh/2 - 82, h=104 → top = bh/2-134. Mascot at y = bh/2-26, height ~108*? Let's compute: CreatureView totalHeight for blob/bean/stubby — scale 0.36. In the screenshots the mascot is ~ 170px tall in a 900-tall screenshot at cssScale... hmm. Let's estimate totalHeight ≈ 300 → *0.36 = 108. So mascot spans bh/2-26-54 = bh/2-80 … bh/2+28. Button top bh/2-134 → no overlap vertically? mascot top bh/2-80 > button top; button bottom = bh/2-30. mascot spans bh/2-80…bh/2+28 → overlaps y bh/2-80…bh/2-30 with button y range bh/2-134…bh/2-30. Yes overlaps!

Button x: at x=40 with w=360 → 40±180 = -140…220. Mascot x: -bw/2+80 = -480+80 = -400 (portrait). So mascot spans -445…-355. Button spans -140…220. No horizontal overlap. 

In landscape: button at x=40 w=300 → -110…190; mascot at -380+80 = -300 → no overlap. Good.

Now positioning the bubble (`by`):
- center: by = height/2.
- top: by = (portrait ? 110 : 24) + bh/2.  Hmm for portrait 'top' the bubble top at 110. Landscape top at 24 (below the HUD? HUD top row bottom ~129 in landscape; the bubble at top 24 would overlap HUD!). Hmm. For landscape where:'top' (step 3), currently by=140 with bh=210 → top=35. So it already overlaps the HUD? In screenshot 3 (which is step 3 landscape) the bubble is at the top overlapping the HUD's "PARTS" label and coin meter... Actually yes! Screenshot 3 shows the bubble covering the top-left HUD and the reveal modal title.

Hmm, step 3 (top) is shown while the RevealModal is open. The reveal modal covers most of the screen. The bubble at the top overlaps the modal's title. That's the "button blocks the text" complaint partly.

For step 3, where should the bubble be? The RevealModal is a centered window. Its content: title at top. Putting the tutorial bubble at the top-center covers the modal title. Better: put step 3's bubble at the *bottom* of the screen (below the modal) or over the modal's lower area. Hmm. Or keep it at the top but higher so it's above the modal window? The modal in landscape is 900 tall centered at 540 → 90…990. So above the modal there's y<90 — only 90px. Not enough.

Alternatively for step 3, the RevealModal has a "PLACE IN POD" button highlighted by the hand. The bubble could sit lower, near the bottom. Actually the reveal modal's buttons are at its bottom (~y 870-960 landscape). Putting the bubble at the bottom would cover them.

Simplest good choice: for step 3, keep the bubble at the top center but make it compact (1-2 lines) — the text is "It lives! Put your freak in a Display Pod. Freaks in pods earn cash every second." That's 2 lines in landscape. The overlap with the modal title is the issue.

Hmm, alternatively place the step-3 bubble at the *top-right* or bottom-left. Let me reconsider: maybe `where:'top'` should be interpreted as "top of screen but offset so it doesn't cover the reveal title" — e.g., portrait 200, landscape 60? In landscape the modal top is 90, so a bubble whose bottom ≤ 90 works: bh ≈ 22+0+textH(2 lines ~76)+0+22 = 120 → by = 90 - 60 = 30 → spans -30…90. Off-screen top. Not great.

Alternative: for step 3, place the bubble at the bottom of the screen, below the modal? Modal bottom = 990, screen 1080 → 90px. No.

OK, what if the step-3 bubble sits over the modal but low, e.g., y ≈ 700? The modal content near y 700 is the income/discovery lines. Hmm.

Honestly, the cleanest: the tutorial bubble during step 3 should point at the "PLACE IN POD" button (hand target) and be placed just above the modal's button row but not covering the creature. Since the modal is 900 tall (90…990) and buttons at ~910, place the bubble centered at y ≈ 700? That covers the income text but not the button.

Hmm, but in portrait: modal h for RevealModal? Not sure. Let me not overthink; the user's complaint for the tutorial is primarily the SKIP-over-text. Screenshot 3 shows the bubble covering the top HUD/modal title which is "button blocks the text"? No, it's the bubble blocking other text.

Given the user's phrasing "in the tutorial the button blocks the text", the main ask is: buttons (SKIP / GOT IT) must not block the bubble text. I'll fix that thoroughly with the layout above. For step 3 I'll keep `where:'top'` but move the bubble so it doesn't cover the reveal modal title: since the bubble is at top and the modal is centered, I can shift step 3's bubble to `y = 140` landscape... it already is.

Hmm wait, actually looking at screenshot 3 again: the bubble spans y ≈ 10…175 (out of 900) and the modal title area is right below at ~180. Actually the bubble doesn't seem to cover the modal title text "SIR NIBSWORTH" (at y~590). It covers the top of the modal window border and the "!" badge. And the tutorial text sits over the modal's purple background. It looks acceptable, though it also covers the HUD.

Hmm, actually in screenshot 3, the bubble covers the coin counter and the "PARTS" HUD. And there's a "!" badge partially covered. Not "buttons block text" though.

I think the main fix is SKIP. Let me also consider: in screenshot 3 the bubble's SKIP is at the top-right, and the text wraps to 2 lines and does NOT go under SKIP (because text is centered at -40 and 2 lines). Actually the text "It lives! Put your freak in a Display Pod. Freaks in pods earn cash every second." — in the screenshot it reads fully; SKIP covers nothing. So step 3 is fine text-wise.

OK so the fix targets steps 1, 2, 4 (skip present, side). My layout redesign handles all.

But wait, with my redesign the text becomes left-aligned and starts below the SKIP row — for step 3 (no button, skip present) the bubble gets taller: head 78 landscape + text 2 lines 76 + pad 44 = ~198. by = 24 + 99 = 123 → spans 24…222. Modal top 90 → bubble covers modal top region 90…222 — more than before. Hmm. But it's fine.

Hmm, actually maybe for step 3 a better `where` is 'side' so the bubble sits at the right/bottom of the screen away from the modal title. In landscape, modal is 90…990 tall, screen 1080 → the bubble at the bottom (y ~ 900) would cover the modal buttons. Hmm.

Leave step 3 at 'top'.

Actually hold on. Let me reconsider step 3's placement in portrait: `by = 210`. With a taller bubble (282) it spans 69…351. RevealModal portrait: let me check RevealModal's size. I don't have it. Let me grep. Actually it's fine.

Let me now move on and just implement.

### Fix (b): STORM banner blocking conveyor

`showBanner`: `const y = this.scale.height > width ? 420 : 330;` and the panel is 100 tall → portrait 370…470, landscape 280…380. beltY portrait 330 → belt frame 316…412. So the banner covers the belt in portrait. In landscape beltY 250 → frame 236…332; banner 280…380 → covers lower belt + below.

Fix: place the banner above the belt with clearance. Belt frame top = beltY - 14 = portrait 316, landscape 236. Banner bottom should be ≤ beltY - 14 - 10. Banner center y ≤ beltY - 24 - 50 = beltY - 74 → portrait 256, landscape 176.

But in landscape, the HUD second row... landscape HUD is single row at top (y = max(68, bh/2+10)), bottom ≈ 68+61=129 or so. Banner at 176 spans 126…226. Overlaps HUD bottom by 3px. Acceptable; and the banner is on top (depth 2500) so it would cover HUD briefly. Hmm.

Alternatively, place the banner *below* the belt: banner top ≥ beltY + 82 (belt frame bottom) + 10 → portrait 422, landscape 342. Banner spans 422…522 portrait — over the Fusion Lab header ("FUSION LAB" at y≈450) and PODS header. Landscape 342…442 — over the panel headers too. But panels are less critical than the conveyor? The user complained about the conveyor specifically.

Hmm. Which is better? The STORM banner is a "wow" announcement; during a storm parts rain down the belt. Blocking the belt is worse. Let me put it above the belt but below the HUD where possible.

Actually wait — reconsider. In portrait, above the belt there's the HUD (top ~410px tall region: round controls + daily + lab + pill). Portrait row2 bottom ≈ 318, belt frame top 316. So there's literally no room between the HUD and the belt in portrait! The banner would have to overlap the HUD.

So for portrait, the banner must go below the belt: belt frame bottom = beltY + 82 = 412. Banner at y = 412 + 60 = 472 spans 422…522. That's over the Fusion Lab / Display Pods headers. Acceptable — it's transient and the player isn't tapping panels during a storm (they're tapping the belt).

Hmm, but it covers the pods header. Mildly bad but far better than covering the belt.

For landscape: belt frame bottom = 250+82 = 332. Banner at y = 332 + 60 = 392 spans 342…442. Panel headers are at ~ (FUSION LAB y≈... in the landscape screenshot "FUSION LAB" is at y≈325 of 900 → in logical terms ~ 900*... let me convert: screenshot 1600x900 maps to logical 1920x1080 → scale 0.833. "FUSION LAB" at screenshot y≈325 → logical 390. So a banner at 342…442 would cover the FUSION LAB header. Hmm.

Alternatively landscape has room above the belt: HUD bottom ≈129 (logical). Belt frame top 236. So a banner at y=182 spans 132…232. That fits! Above the belt, below the HUD. 

For portrait there's no room above; go below the belt.

So:
```
const beltTop = this.belt ? this.belt.y - 14 : (portrait ? 316 : 236);
const beltBottom = this.belt ? this.belt.y + 82 : (portrait ? 412 : 332);
```
Hmm, `this.belt.y` = beltY. Let me just use beltY from the scene. GameScene has `this.belt` (a Belt container) at y=beltY.

Portrait: y = beltBottom + 60.
Landscape: y = beltTop - 60.

Let me check landscape: beltTop=236 → y=176, spans 126…226. HUD bottom: landscape round controls `y = max(68, bh/2+10)`, bh = max(122, minBox). At 1600x900 cssScale 0.533 → cssTarget(46)=ceil(46/0.533)=87 → minBox... hmm depends. bh ≈ 122? then y = 122/2+10 = 71 → bottom = 71+61 = 132. Banner top 126 → overlaps HUD bottom by 6px. It's a glass panel at depth 2500 — briefly covers the very bottom edge of the round buttons. Acceptable.

Hmm, but actually, is it better to just not cover the belt and accept covering part of the HUD? The HUD is static; the belt is the action. Yes.

Actually, alternatively I could place the banner in the dead zone *between* the belt frame top and the HUD in landscape, and in portrait just above the panels. Let's go with my plan.

Hmm, wait. Let me reconsider portrait once more. Portrait beltY=330; the area directly below the belt (412) to the panel top... The Fusion Lab panel starts at about y=430 (from screenshot 1: "FUSION LAB" title at ~325/900*1920 = 693? no).

Hmm, screenshot 1 is 1600x900 (landscape-ish)? No wait, screenshot 1 shows the portrait layout (FUSION LAB left, DISPLAY PODS right) — that's the landscape layout! In portrait the panels stack vertically. So all 5 screenshots are landscape. OK.

So in portrait the panels stack: Fusion Lab on top (y ~430-1100), Display Pods below. So a banner at 422…522 covers the Fusion Lab header. Meh but transient.

Alternatively in portrait put the banner *above* the belt regardless, overlapping the HUD's second row — no, worse.

Hmm, what about placing the banner at the vertical center of the "dead space" between belt bottom and panel top? In portrait, panel top is around 430? and belt bottom 412 → 18px. No room.

OK: portrait → below belt (422…522). Fine.

Hmm, actually maybe better in portrait: put it above the belt at y such that it overlaps the HUD but is above the belt: y = 316 - 50 - 10 = 256 → spans 206…306. That covers the second HUD row (row 2 spans 84…318... wait row2 bottom 318). Hmm that would cover the daily/lab buttons. Those are important.

I'll go with below-the-belt in portrait.

Wait, one more consideration: the event pill in portrait is at ey=196 which is in the HUD gap. Fine.

### Fix (c): FREAKDEX + FREAK FILE polish

Issues:
1. Header lines at y=138 and 174 overlap the Tabs row (tabs at y=100 with bh=portrait?124:70 → portrait tabs span 38…162; landscape 65…135). So portrait header at 138 (text size 34 → spans ~121…155) overlaps the tab bottom 162. Yes overlap!
   Fix: move the header text below the tab row. Portrait tabs bottom = 162 → header at 186, badges at 224, strip at 268(?), etc. Shift everything down ~26px. But the grid must still fit.
   
   Alternatively reduce tab height. The Tabs class: let me check how bh is computed in Tabs. `new Tabs(scene, w/2, 100, [...], 940, cb)` — Tabs(scene, x, y, labels, width, onSelect). Inside, tab height maybe based on label size. Let me read Tabs.

Let me read widgets.ts Tabs (302-340).

2. Portrait close button covers STATS tab. Fix: reduce the tabs total width in portrait so tabs don't extend under the close button, e.g., `w = portrait ? 800 : 940`, and/or move the tabs down. Actually the close button is at content (w - cs/2 - 8, cs/2 + 8) = (1000-64-8, 64+8) = (928, 72) with cs=128 → box x 864…992, y 8…136. Tabs span x 30…970 (w=940 central), y 38…162. Overlap: x 864…970, y 38…136. So the STATS tab (rightmost, x 745…970) is partially covered.
   Fix: make tabs narrower and/or start further left, and move tabs down below the close button. E.g., tabs `w = portrait ? 820 : 940`, x = w/2 - 40? Hmm. Simplest: for portrait, use width 860 and shift the tab row down to y=120, plus reduce header overlap.

Hmm, the tabs are added to `this.add_(this.tabs)` — note `add_` probably adds to `content` (since Modal has `add_`? Let me check). Actually in Modal, content is at (-w/2,-h/2) so content coords are window-local from the top-left. `this.tabs = new Tabs(scene, w/2, 100, ...)` then `this.add_(this.tabs)`. So tabs at content (w/2, 100).

The close button is added to `win` at `(w/2 - cs/2 - 8, -h/2 + cs/2 + 8)` → in content coords that's `(w - cs/2 - 8, cs/2 + 8)`.

So to avoid overlap, the tab row's right edge must be < `w - cs - 8` in content coords... i.e. tab area right edge ≤ 1000-128-8 = 864. With tabs centered at w/2=500 and total width 940 → 30…970. Need ≤864 → shift left: center = (30+864)/2 = 447, width = 834 - 60? Let's simply set tabs width 800 and center 440 → spans 40…840. Then the tabs are visibly left-shifted relative to the window center. Hmm, asymmetric.

Better: move the tab row DOWN so it's below the close button (close bottom = 136). Tabs at y=170 with bh=124 → 108…232. Then header at 260, badges 300, strip 330... but portrait window h=1640, so plenty of room? Then the grid: gridTop must fit rows. With 72 cells at 6 cols = 12 rows; ch = min(148, (1640-24-top-11*10)/12) = min(148, (1640-24-top-110)/12) = min(148,(1506-top)/12). For top=560: (946)/12=78.8 → ch=78.8. That's small but OK-ish. Currently gridTop portrait = ?
sortY = chipY2 + chipH/2 + 22 + sortH/2; chipY=300, chipH=72 → chipY2 = 300+72+14 = 386; sortY = 386 + 36 + 22 + 42 = 486; gridTop = 486 + 42 + 24 = 552. So portrait gridTop is already 552 → ch = min(148, (1506-552)/12=79.5) = 79.5. So the grid cells are ~79 tall. That's why the "wall of purple boxes" looks bad — cells are small and mostly unknown.

OK so portrait gridTop 552 currently and the header at 138. If I move the header/badges down I must keep gridTop ≤ 552 or accept smaller cells.

Hmm. Instead of moving the header down, maybe remove the redundant header overlap by moving the *tabs up*? Tabs at y=100, bh=124 → 38…162. If tabs were at y=60 with bh=100 → 10…110, and the close button at y 8…136 still overlaps x-wise. The tabs would need to avoid the close button's x range.

What if the tabs for portrait just don't extend under the close button: set tabs width so the right edge ≤ 856, i.e., width 826 centered at 443. Or keep centered at w/2=500 and width = 2*(856-30)/... hmm.

Cleanest: In portrait, reduce the tabs' width to `w - 2*cs - 40` and center them at `(cs + 20) + (w - 2*cs - 40)/2`... that shifts left, leaving symmetric margins of cs+20 = 148 on both sides. Tabs width = 1000-296 = 704, center = 148+352 = 500 → centered, spans 148…852. Nice and symmetric, clear of the close button (which starts at x 864). 

For landscape: cs=84, w=1480 → tabs width = 1480-2*104 = 1272, center 740 → spans 104…1376. Close button at (1480-42-8)=1430 → 1388…1472. Clear. Good. Current landscape width 940 → spans 270…1210. Changing to 1272 makes tabs wider — probably fine/better.

Hmm, but `Tabs` computes per-tab width = min(maxW?, (width - (n-1)*gap)/n). Let me read Tabs to be sure 940 is a total width.

3. Grid styling: unknown cells at alpha 0.72 with a 4px stroke 0x463a72 and `???` labels — "wall of dead purple boxes". Improve: use a darker/flatter fill for unknown cells with reduced alpha, remove the bright-ish stroke, and show a subtle lock icon or a dimmed silhouette. Also reduce the card alpha to ~0.5 and use a darker tint.

Actually simpler: unknown cell → `panelTex(cw,ch,'card')` with `setTint(0x2a2050).setAlpha(0.85)` and stroke `0x352a5e` width 2; label `'???'` in `#5f5880`. And owned cells keep the variant stroke.

Hmm, I need to be careful not to over-change. The user says "looks extremely bad". Let me make targeted improvements:
- Fix header/tab overlap (bug).
- Fix close-button over STATS (bug).
- Improve unknown-cell appearance (polish).

4. `CollectionDetailModal` (FREAK FILE):
- Share button at `(124,124)` overlaps the title/subtitle? Title at y=24 size 44 → spans ~2…46; subtitle at 82. Button at (124,124) size 140 → spans y 54…194, x 54…194. Title is centered at cx=430 (portrait w=860) with wrap 780 → the title "SIR NIBSWORTH" is ~ 400 wide → spans 230…630. So the share button at x 54…194 doesn't overlap the title. Subtitle centered too. So no overlap with text; but it overlaps the creature's glow? The glow is at (cx, stageY-150) = (430,350) scale 2.2 → 64*2.2 = 141 radius. Fine.
  Hmm, so what's "extremely bad"? The portrait window h=1040, content ends ≈ y 600 → lots of empty purple below. Also the text lines might overlap the creature: stageY=500, creature at scale min(0.85, 400/totalHeight). If totalHeight ~ 300 → scale 0.85 → height 255 → spans 372…628. Then `y = stageY + 70 = 570` → the income text at 570 overlaps the creature's legs (bottom 628)! Yes — in the screenshot the "Earns $72 per second" etc. Actually in screenshot 3 (RevealModal, not this). Hmm.

  Let me look at the FREAK FILE screenshot... I don't have it attached. But per the summary, portrait leaves a large empty purple region below the content → "extremely bad".

Fix: tighten the portrait window height and push the text below the creature. Let me restructure:
- portrait: w=860, h=880. stageY = 420. Creature height up to 320. Text: title at 24, subtitle 82, then creature, then income at stageY + 190.
  
Hmm, let me define layout more carefully:
- title y=24
- subtitle y=82
- creature center stageY = portrait ? 430 : 380 (with the glow).
- After the creature, the info lines start at `stageY + creatureHalf + 60`.

Where creatureHalf = (scale*totalHeight)/2. We can compute after creating cv: `cv.totalHeight * cv.scaleY`.

Let me restructure:
```
const cv = new CreatureView(...);
const sc = Math.min(portrait ? 0.8 : 0.72, (portrait ? 360 : 300) / cv.totalHeight);
cv.setScale(sc);
const half = (cv.totalHeight * sc) / 2;
let y = stageY + half + (portrait ? 70 : 54);
```
And the window height: portrait content bottom ≈ y + 90 → h = 2*(y + 90)? Since content coords start at top-left, the window height must be ≥ contentBottom + padding. We need h before super() though — Modal's constructor takes w/h. Hmm! `super(scene, {w, h, title})` is the first statement, so we can't measure the creature first.

So the window height must be a constant. Options: keep h=1040 but center the content vertically so there's no big empty region... The empty region is because content ends at ~600 and the window is 1040 → the window's bottom half is empty. Better: reduce h to ~780 portrait so content fills it. Content: title 24, subtitle 82, creature (scale 0.8 * ~300 = 240 → 240 half=120) centered at stageY → we want stageY such that creature top > 120. Let's set stageY = 420, creature spans 300…540. Then y = 540+70 = 610, income 610, +54 = 664 variants line, +54 → 718. Window h = 780 → content bottom 718 + padding 40 = 758 < 780. 

For landscape: w=720, h=780. stageY=380, creature scale min(0.72, 300/total) → if total≈300 → 0.72 → 216 → half 108 → spans 272…488. y = 488+54 = 542, income 542, variants 596. Also unowned branch: hint 542 (wrap 640 → maybe 2 lines → to 590), +80 → 670. h=780 works.

Hmm, but what is CreatureView.totalHeight? Unknown exactly. Let me check. If totalHeight is e.g. 420, scale = min(0.8, 360/420=0.857) = 0.8 → 336 → half 168 → creature spans 252…588 at stageY 420. Then y = 588+70 = 658, income 658, variants 712 → content bottom 712+40 = 752 < 780. OK still fits. Good, but tight-ish.

Let me check CreatureView totalHeight quickly.

Actually, I should check. Let me grep.

Also, the share button position (124,124) is fine then; but in the current layout it's near the top-left. Keep or move to the bottom? Keep it; it doesn't overlap.

Hmm, "looks extremely bad" for the freak file — maybe mainly the empty space. Let me set portrait h=800, landscape h=760, and reposition the info lines relative to the creature.

Wait, but if the window is shorter, Modal's `fitScale()` may scale it up (fitScale = min(1, ...)) — capped at 1, so no scaling up. Fine.

### Fix (d): orderCard coordinate space

Rewrite with card-local coords:
```
private orderCard(o, i, x, y, cw, ch, income) {
  const scene = this.scene;
  const portrait = portraitOf(scene);
  ...
  const card = scene.add.container(x, y);
  card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(claimed ? 0.7 : 1));
  const face = customerFace(scene, portrait ? 104 : 100, ch / 2, cust?.color ?? 0x8888aa, portrait ? 54 : 48);
  card.add(face);
  const tx = portrait ? 200 : 190;
  card.add(txt(scene, tx, portrait ? 56 : 42, ...).setOrigin(0, 0.5));
  ...
  const btn = new Button(scene, cw - 170, ch / 2, {...});
  card.add(btn);
  this.page.add(card);
}
```
Note: previously `customerFace(scene, x+…, y+…)` returned a container placed at absolute coords and then its `.list.forEach(g => card.add(g))` re-parented the children — which broke it. Now we add the face container directly (containers can be nested).

Let me read the full orderCard to rewrite precisely. Need lines 1658-1694. Let me read 1630-1710.

Also need to confirm `ch` values: portrait 300 / landscape 182. The card content layout uses `portrait ? 56 : 42` etc. With ch=182 in landscape and 4 text lines at 42/80/126/160 → the last at 160 with ch=182 → OK.

Now, let me also check the header at `portrait?176:168` — the ORDERS tab header. The tabs are at content y=100 with bh up to 124 portrait → bottom 162. Header at 176 → OK for portrait. Landscape header at 168, tabs bottom 135 → OK. But wait, the WeeklyModal has the same issue as DexModal: the close button covers the rightmost tab (SPECIMEN)? Tabs width 940 at w/2. Portrait w=1000 → tabs span 30…970; close at 864…992 → covers SPECIMEN. Same bug! The user said "in the weekly contracts in orders its blocked by some big buttons with circles" — that's the orderCard bug. But the tab/close overlap also exists in WeeklyModal. Let me fix Tabs width in both modals (or better: fix it once in the `Tabs`/`Modal` design? No—fix per modal).

Hmm, actually maybe better: fix `Modal` so the close button doesn't overlap content... but tabs are content. I'll adjust each modal's tabs width.

Let me now read the needed code pieces: Tabs in widgets.ts, orderCard in modals.ts, RevealModal size, CreatureView totalHeight, Hud.ts (for pill/landscape row) and the Modal constructor + add_ to confirm.

Let me batch reads.

Good. Now let me check the RevealModal size, the Hud.ts pill, and CreatureView totalHeight. Also check how `Tabs` width param `w` is used: `bw = min(300, (w - (labels-1)*14)/labels)`. So `w` is roughly the total allowed width. For DexModal portrait with w=940 and 4 labels: bw = min(300, (940-42)/4 = 224.5) = 224.5. Total = 4*224.5 + 3*14 = 898+42 = 940. So spans x0=30…970 (centered at w/2=500 → 500-470=30). Yes.

Now, if I reduce to w=704 for portrait: bw = min(300, (704-42)/4 = 165.5) = 165.5 → total = 662+42 = 704 → spans 148…852. Good, clears the close button (864+).

For WeeklyModal portrait with 3 labels: bw = min(300, (940-28)/3 = 304) = 300 → total = 900+28 = 928 → centered at 500 → 36…964. Close covers 864…992 → overlaps the SPECIMEN tab. With w=704: bw = min(300, (704-28)/3=225.3) = 225.3 → total 676+28=704 → spans 148…852. Good.

Landscape: DexModal w=940, 4 labels: bw = min(300,(940-42)/4=224.5)=224.5 → spans 270…1210. Close button at 1480-42-8 = 1430, box 1388…1472. No overlap. Fine, keep 940? Actually with 12 cols grid in landscape the window is 1480 wide; tabs at 270…1210 centered — fine.

Hmm, but for consistency maybe keep landscape as is.

Now let me read Hud.ts event pill area and RevealModal, CreatureView totalHeight.

Let me grep for totalHeight in CreatureView.

Now let me check `creatureHeight` in art to know the range of totalHeight.

Actually not critical. Let me estimate: RevealModal uses `sc = min(0.95, (stageY - topY)/cv.totalHeight)` and stageY=660 portrait (h=1180). Not helpful.

Let me just grep creatureHeight.

Actually, let me check the CollectionDetailModal with the actual displayed size. In the screenshots there's no freak file. Let me just design conservatively using a computed layout.

Let me check creatureHeight quickly, then start editing.

Good. beltY portrait=330, landscape=250. Belt frame top = beltY-14, bottom = beltY+82.

Now let me write the fixes.

## Fix (b) — banner position in GameScene.showBanner

```ts
private showBanner(text: string, color: string, icon?: string) {
  const { width } = this.scale;
  const portrait = this.scale.height > width;
  // The conveyor is the one strip the player is watching during an event, so the
  // announcement never sits on it: it hangs just above the belt on wide screens
  // (between the belt and the top bar) and just below it on phones, where the top
  // bar already fills the space above the conveyor.
  const beltTop = this.belt.y - 14;
  const y = portrait ? this.belt.y + 82 + 60 : beltTop - 62;
  ...
```
Wait, banner height is 100 → half 50. Above the belt: center y = beltTop - 10 - 50 = beltTop - 60. Landscape beltTop = 236 → y=176. spans 126…226. Good.
Below: center y = beltBottom + 10 + 50 = beltBottom + 60. Portrait beltBottom = 412 → y=472 → spans 422…522. Good.

`this.belt` is `Belt` extends Container presumably with y = beltY. Let me verify Belt extends Container. The summary says `this.belt = new Belt(this, this.state, this.fx, 0, width, beltY)`. Assume it's a Container with x=0,y=beltY. Yes (summary: frame `y-14 … y+82` relative to container y).

Now also the banner width: `w = Math.min(width - 60, text.length * 26 + 220)` — for landscape width 1920, text length 28 → 28*26+220 = 948. Fine.

Hmm, one more: with `icon` the text is at x=40 and the icon at `-t.width/2 - 20`. Fine.

## Fix (a) — Tutorial.show()

Rewrite the layout section. Current code lines 109-163.

New code:

```ts
    this.layer.setVisible(true);
    const def = STEPS[s];
    const { width, height } = this.scene.scale;
    const portrait = height > width;
    const label = portrait ? def.text.replace('buy UPGRADES', 'spend cash in the SHOP') : def.text;
    // The bubble grows to fit its message: the text is laid out from the top-left of
    // a column that starts right of the mascot, and the SKIP / action buttons get
    // their own reserved rows so they can never sit on top of the words.
    const bw = portrait ? 960 : 760;
    const pad = portrait ? 30 : 22;
    const headH = s >= 1 ? (portrait ? 108 : 80) : 0;
    const btnH = def.button ? (portrait ? 104 : 84) : 0;
    const footH = def.button ? btnH + (portrait ? 20 : 16) : 0;
    const textX = -bw / 2 + (portrait ? 186 : 172);
    const textW = bw - (portrait ? 186 : 172) - (portrait ? 34 : 28);
    this.text = txt(this.scene, textX, 0, label, {
      size: portrait ? 36 : 30,
      color: '#2a1838',
      stroke: null,
      wrap: textW,
      lineSpacing: portrait ? 8 : 6,
    }).setOrigin(0, 0);
    const bh = Math.round(pad + headH + this.text.height + footH + pad);
    let bx = width / 2;
    let by = height / 2;
    if (def.where === 'side') {
      bx = portrait ? width / 2 : width * 0.745;
      by = portrait ? height - bh / 2 - 300 : 700;
    } else if (def.where === 'top') {
      bx = width / 2;
      by = (portrait ? 96 : 24) + bh / 2;
    }
    this.bubble.setPosition(bx, by);
    const bg = this.scene.add.image(0, 0, panelTex(this.scene, bw, bh, 'light'));
    this.bubble.add(bg);
    const mascot = new CreatureView(...same...);
    mascot.setScale(0.36);
    this.bubble.add(mascot);
    this.mascot = mascot;
    this.text.setPosition(textX, -bh / 2 + pad + headH);
    this.bubble.add(this.text);
    if (def.button && this.btn === undefined) {
      this.btn = new Button(this.scene, 40, bh / 2 - pad - btnH / 2, {...});
      this.bubble.add(this.btn);
    }
    if (s >= 1) {
      const skH = portrait ? 84 : 64;
      const sk = new Button(this.scene, bw / 2 - (portrait ? 150 : 118), -bh / 2 + pad + skH / 2, {
        w: portrait ? 240 : 180, h: skH, color: 0x6b5aa6, label: 'SKIP', size: portrait ? 28 : 24, onClick: () => this.skip(),
      });
      this.bubble.add(sk);
    }
```

Wait — the text was created before the bg but added after → correct z-order. But the `txt()` call adds to the scene; then adding to bubble moves it. Fine.

But careful: I create `this.text` before `bg`, and I add bg first then text → text on top of bg. Then mascot added after bg → mascot on top of bg but below text? Order: bg, mascot, text, btn, sk. Mascot is left of text so no overlap. Fine.

Also: for the mascot position `(-bw/2 + 80, bh/2 - 26)` — with the taller bubble the mascot stays bottom-left. Good.

Hmm, but with `headH` reserved for skip, the text starts below the SKIP row. For step 3 (top, has skip, no button): bh = 22 + 80 + textH + 0 + 22 (landscape). textH for 2 lines at 30 with wrap 560: "It lives! Put your freak in a Display Pod. Freaks in pods earn cash every second." = 78 chars; chars/line ≈ 560/(30*0.55)=34 → 3 lines → height ≈ 3*(30*1.2+6)= 3*42=126. So bh = 22+80+126+22 = 250. by = 24 + 125 = 149 → spans 24…274. RevealModal landscape: h=960 → window spans (1080-960)/2=60 … 1020 (before fitScale). fitScale landscape: min(1, (1920-40)/980=1.9, (1080-40)/1030=1.009) = 1. So window spans y 60…1020. The tutorial bubble 24…274 covers the modal's top 60…274 including the title banner at y=60+4 and the "RARE!" text at stageY-... Actually `this.text(cx, 70, rText, ...)` in content coords → window local y = -h/2 + 70 = -480+70 = -410 → screen y = 540-410 = 130. Uh oh — the tutorial bubble (24…274) covers the rarity text at y≈130!

Screenshot 3 shows exactly this: the "!" and the bubble covering the modal top. Hmm, but the rarity text isn't visible in screenshot 3 because the bubble covers it.

Hmm. So for step 3, the bubble at the top covers the reveal's rarity banner. That's bad but the user didn't explicitly complain... Actually the user's screenshot 3 IS the tutorial-over-reveal case, and the complaint "in the tutorial the button blocks the text" might refer to it.

For step 3, better to place the bubble at the *bottom* of the screen. In landscape, the RevealModal buttons (PLACE IN POD / SELL) are at the bottom of the window (~ y 940-1000 screen). Hmm, they're at stageY+... let me check: y after income lines; the place button is likely at h - 100. So bottom area is occupied.

Alternative for step 3: use `where: 'side'` so the bubble sits at the right side, y=700. RevealModal w=940 landscape → window spans x 490…1430. A side bubble at bx = width*0.745 = 1430, bw=760 → spans 1050…1810 → overlaps the modal's right part (up to 1430). Hmm, covers ~380px of the window's right side, where the buttons are (buttons likely full width). Hmm.

OK, what about placing step 3's bubble at the bottom-right, below the modal? Window bottom = 1020, screen 1080 → 60px. No.

Honestly, overlapping the reveal modal is somewhat inevitable while the tour is running. But we can reduce it: place the step-3 bubble at the very top (y ≈ 8 + bh/2) so it covers less. Or... 

Alternative: for step 3, don't show the bubble at the top; instead show it near the hand target (the PLACE IN POD button) but offset upward? The hand points at the button (bottom of modal). A bubble just above the modal's bottom buttons would cover the income/discovery text but not the buttons.

Which is worse: covering the "RARE!" title or the income text? The income text is informative for the player... The reveal modal is transient (the player dismisses it by placing/selling).

Given the user's explicit complaint is about the *button covering the text* inside the bubble, and screenshot 3 shows the bubble at the top over the modal, I think a reasonable improvement for step 3 is to move the bubble to the bottom-center of the screen above the modal's buttons? No...

Let me look at screenshot 3 more carefully. The bubble is at the top, and BELOW it we see the modal with the creature. The modal's "RARE!" text isn't visible (covered). The modal's title "SIR NIBSWORTH" is visible at y~590 in screenshot coords. So the bubble covers where "RARE!" would be.

Hmm, what if for step 3 I keep `where:'top'` but position the bubble at the top-center of the *screen* and accept it? The user's main complaint is the button-over-text. I'll fix the button-over-text primarily, and for step 3 I'll shift the bubble's top to a small margin so it covers the least.

Actually — wait. There's a neat option: make step 3's bubble sit at the top but *narrower* and centered, so it doesn't cover the whole top. Doesn't help since the rarity text is centered too.

Alternative: for step 3, since the RevealModal covers the screen, the tutorial bubble could be placed at the *bottom of the screen*, and I could raise the RevealModal's buttons? No, too invasive.

Hmm. Let me reconsider: maybe the RevealModal's rarity text at y=70 is at screen y = 130 landscape. The tutorial's step-3 bubble at `by = 24 + bh/2`. If bh=250 → top=24, bottom=274. To not cover y=130 we'd need the bubble above 130 or below ~200. Above: top 24, bottom 130 → bh ≤ 106 → too small for the text.

What if the tutorial bubble for step 3 goes to the very top (y = bh/2 + 6 → 6…256)? Still covers 130.

OK so overlap is unavoidable at the top. Let me instead place the step-3 bubble at the bottom-center of the *screen*, over the modal's lower third, just above the action buttons. In landscape the modal's action buttons: let me check where they are. Let me read the rest of RevealModal (lines 219-330) to see.

Actually, simpler and better: the step-3 bubble can be placed at the *top-left / top-right corner*? Hmm.

You know what — let me reconsider. Maybe I'm over-thinking. The user listed 4 bugs. For the tutorial, the concrete complaint is "the button blocks the text" → the SKIP/GOT IT buttons overlapping the bubble text. I'll fix that well. For step 3, I'll place the bubble so it sits at the bottom area above the modal's buttons — but I need to know the button positions.

Let me read RevealModal lines 219-340 to see the button layout.

Actually, an easier idea for step 3: use `where: 'side'` in landscape (bx = width*0.745, by = 700) — the modal is centered 490…1430 wide and 60…1020 tall. A bubble at 1050…1810 x, 575…825 y covers the modal's right portion at that height — which is where the description lines are (centered). Hmm.

I'll just leave step 3 at 'top' and accept partial overlap of the modal's top; the important thing is the bubble text is readable and the buttons don't cover it. Actually, let me at least move the rarity text? No, out of scope.

Hmm, but hold on: maybe I can place step 3's bubble at the top AND make the reveal modal's title area still visible by putting the bubble higher. Meh.

Decision: keep step 3 at 'top' with `by = (portrait ? 120 : 24) + bh/2`. Accept.

Hmm, wait. Actually for portrait, the RevealModal is h=1180, window w=940. Portrait screen 1080 wide → fitScale = min(1, (1080-40)/980 = 1.06, (1920-40)/1250 = 1.5) = 1. Window spans y = 960-590 = 370 … 1550. So in portrait, the tutorial bubble at top (top=120, bottom=120+bh≈370) exactly meets the modal top at 370. 

And the rarity text in portrait is at content y=70 → window local -590+70 = -520 → screen 960-520 = 440. Bubble bottom 370 < 440. So no overlap in portrait. 

Landscape: bubble 24…274 vs rarity at 130 → overlap. To fix landscape, I could place the step-3 bubble at the top but only if it fits above the modal (60). Impossible.

Alternatively for landscape place step 3's bubble at the *bottom* of the screen, under the modal? The modal bottom is 1020, screen 1080 → 60px. No.

OK — alternative: in landscape the reveal window is 960 tall out of 1080, leaving only 60px top/bottom. So any tutorial bubble must overlap. The best spot to overlap the least important content: the bottom of the modal (where the income/discovery text lines are) — but the action buttons are there.

Let me check the reveal modal's button positions. If buttons are at content y ≈ h-100 = 860 (window local 380) → screen y = 920, spanning ~880…960. So the bubble at the bottom would need to be above y=880: bubble center ~ 780, bh 250 → 655…905. Covers the modal's income text region (which is at stageY+50=640 onward). Hmm, similar.

So either way something is covered. The current top placement covers the "RARE!" title and the rays top. Given the hand points to the PLACE IN POD button, a bubble near the bottom might actually be more contextual.

Hmm, but I don't want to regress. Let me keep it simple: keep 'top' for landscape too but hug the top edge. And crucially, the text won't be covered by buttons.

OK moving on. Actually, one simplification: since the bubble grows to fit, `where:'top'` for landscape at y=24 might exceed the top of the screen if bh > 48. No: by = 24 + bh/2 → top = 24. Fine.

Hmm, but the landscape HUD is at the top and the bubble would cover it. In screenshot 3 the bubble covers the HUD. With the bubble top at 24, it covers the HUD from 24 down. The HUD's round buttons are at y ~71 center → covered. During the reveal modal, the HUD is dimmed anyway (dim covers it). So covering the HUD is fine.

OK good — keep landscape top = 24.

Hmm, but actually, wait: for step 3, does `where:'top'` even need the SKIP row at the top? With headH reserved, the bubble is taller. Fine.

Let me now also double check: with the new layout, does the `side` landscape bubble at by=700 (fixed) fit? bh for step 4 (button+skip, landscape): pad 22 + head 80 + textH + foot (84+16=100) + pad 22. textH for step 4 landscape: "Cash rolls in by itself. Keep fusing, fill your pods and buy UPGRADES. Rarer parts and mutations earn way more!" = 113 chars, wrap 560 → ~34 chars/line → 4 lines → 4*42=168. bh = 22+80+168+100+22 = 392. by=700 → spans 504…896. Screen height 1080. OK, fits. But it may cover the pod panel area (Display Pods at x 1000+). Actually the side bubble is at bx=1430, spanning 1050…1810 — over the Display Pods panel. That's already the case today (screenshot 4 shows it over the pods). Fine.

Portrait step 4: bh = 30 + 108 + textH + 124 + 30. textH portrait size 36, wrap = 960-186-34 = 740. text ~127 chars ("...spend cash in the SHOP...") → chars/line ≈ 740/(36*0.55) = 37 → 4 lines → 4*(36*1.2+8) = 4*51 = 204. bh = 30+108+204+124+30 = 496. by = height - bh/2 - 300 = 1920 - 248 - 300 = 1372 → spans 1124…1620. Screen 1920 tall. Pods panel at y=1170 (portrait podsPos y=1170). Hmm, the bubble covers y 1124…1620 which is the pods area — same as before (previously bh=330 → by = 1920-165-300 = 1455 → 1290…1620). So similar. Fine.

Hmm, `s === 4 ? 820 : ...` — the original had a special case: `by = portrait ? (s === 4 ? 820 : height - bh / 2 - 300) : 700`. For portrait step 4 it used 820 (over the lab/upper area). With the new taller bubble (496), by=820 → spans 572…1068 — covers the Fusion Lab. Hmm, the comment says "the last tip sits over the lab on phones so the freshly filled pod stays visible". Since the bubble is now taller, maybe keep the bottom at the same place: bottom = 820 + 165 = 985 → by = 985 - bh/2 = 985-248 = 737.

Hmm, I'll keep `s === 4 ? 820` but adjust to anchor the bubble's *top*? Actually the original intent: keep the bubble high enough that pods stay visible. With bh=496 at by=820, the bubble spans 572…1068 — the pods start at 1170, so they remain visible. Good. Keep 820.

But wait, does the step-4 portrait bubble's hand point to the upgrades button (targets[4])? Yes probably. The hand is at the target's screen position. Fine.

## Fix (c) — DexModal

Changes:
1. Tabs width: `const tabW = portrait ? 704 : 940;` Actually careful: `new Tabs(scene, w/2, 100, [...], 940, cb)`. For landscape keep 940; for portrait use 704. Hmm, but let me compute the landscape close-button clearance: cs = max(84, cssTarget(46)). At cssScale 0.533 → 87 → cs=87. Close at x = 1480/2 - 43.5 - 8 = 688.5?? No wait — the close button is added to `win`, with x = o.w/2 - cs/2 - 8 = 740 - 43.5 - 8 = 688.5 (win-local), and the win is at screen center. In content coords, the close is at `688.5 + w/2 = 688.5 + 740 = 1428.5` → box 1385…1472. Tabs (940 wide centered at 740) span 270…1210. Clear. Good.

   For portrait: cs = max(108, cssTarget(46)). At 390x844 cssScale 0.361 → 46/0.361 = 127.4 → 128. Close in content coords at `w/2 - cs/2 - 8 + w/2`? Careful: the close button is added to `win` at `(o.w/2 - cs/2 - 8, -o.h/2 + cs/2 + 8)`. Content is at `(-w/2, -h/2)` in win space. So in content coords: x = (w/2 - cs/2 - 8) - (-w/2) = w - cs/2 - 8 = 1000 - 64 - 8 = 928. y = (-h/2 + cs/2 + 8) - (-h/2) = cs/2 + 8 = 72. Box: 928±64 = 864…992, 8…136.

   Tabs at center 500 width W → span 500-W/2 … 500+W/2. Need 500+W/2 ≤ 856 → W ≤ 712. Use 700. Then bw = min(300, (700-42)/4 = 164.5) = 164.5 → total = 4*164.5+3*14 = 658+42 = 700 → span 150…850. Good.

   Hmm, 164-wide tabs with a label like "COLLECTION" at font size 32 → text width ~ 32*0.55*10 = 176 > 164.5 → overflow! Hmm. Button labels don't wrap. So "COLLECTION" would overflow the tab.

   Options: reduce the tab font size when narrow, or move the tab row below the close button.
   
   Better: move the tab row DOWN below the close button (close bottom = 136), i.e., tabs at y = 136 + bh/2 + 12. Portrait bh=124 → y = 210. Then tabs span 148…272. And the header text must go below 272.
   
   But then gridTop must increase by ~110 → cells shrink. Portrait grid rows: gridTop currently 552 → with +110 = 662 → ch = min(148, (1640-24-662-110)/12 = 845/12 = 70.4) → 70 tall. Too small.

   Alternative: reduce the number of columns in portrait from 6 to 5 → rows = 15 → worse.
   
   Hmm, alternatively: make the tab row narrower but also *shrink the tab labels* (e.g. use shorter labels in portrait: 'DEX'? no).
   
   Alternative: shift the tab row LEFT so it ends before 856, keeping width 940 but centered at (30+856)/2 → but width 940 > 826. So keep width 826 centered at 443 → span 30…856. Tabs would be off-center relative to the window (30 left margin vs 144 right margin). Visually a bit odd but acceptable? Hmm.

   Alternative better: for portrait, only reserve room for the close button on the right: tabs width = w - cs - 40 = 832, centered at (cs+20 + (w-cs-20) )/2 = (148 + 980)/2 = 564 → span 148…980. But 980 > 856 → overlaps close (864…992). No: if width = w - cs - 40 = 1000-128-40 = 832 and I want the right edge ≤ 992, center = 992 - 832/2 = 576 → span 160…992. Overlaps the close box (864…992 x, 8…136 y). Overlap in x, but the close is at y 8…136 and tabs at y 38…162 → y overlap 38…136. Bad.

   Hmm. What if the tabs are placed at y=100 but the close button is moved to the *top-left* instead? That would free the right side. But the close is part of `Modal` — changing it affects every modal. Actually moving the close button to the top-left would be fine visually for all modals... but the title banner is centered; top-left is empty. Hmm, that's a global change; risky but simple. However some modals might have content at the top-left. Risky.

   Better approach: in portrait, make the tabs full-row *below* the close button but reduce the header/grid spacing to compensate:
   - tabs at y = 200 (span 138…262).
   - header text at y = 290 (below tabs).
   - badges at 330.
   - strip at 386.
   - chips at 440 / chipY2 = 526.
   - sortY = 526+36+22+42 = 626; gridTop = 626+42+24 = 692 → ch = min(148, (1640-24-692-110)/12 = 814/12 = 67.8). Too short.

   Alternatively increase the portrait window height from 1640 to 1780? The window is already 1640 in a 1920-tall screen; fitScale portrait = min(1, (1080-40)/1040=1.0, (1920-40)/1710=1.1) = 1.0 (width-limited). So we could grow h up to ~1880/1710*... Actually fitScale = min(1, (width-40)/(w+40), (height-40)/(h+70)). For 1080 width, w=1000 → (1040)/(1040)=1.0. So exactly 1. Increasing h beyond 1710? (1920-40)/(h+70) ≥ 1 → h ≤ 1810. So h could go to 1800. That gives 160 more px for the grid → ch = (1800-24-692-110)/12 = 974/12 = 81. Meh, marginal.

   Hmm. This is getting complicated. Let me step back.

   What if instead of moving the tabs, I make the portrait tabs *narrower with smaller font* and shorter labels? E.g. portrait labels ['DEX','SECRETS','PARTS','STATS']? But 'COLLECTION' → 'DEX' loses meaning.

   Actually: the tab width 164.5 at font size 32 — the Button label is centered and can overflow the button bg. But `Tabs` uses `size: portrait ? (labels.length >= 5 ? 26 : 32) : 30`. With 4 labels → 32. If I lower the portrait tab font to 26, "COLLECTION" ≈ 10 chars * 14.3 = 143 < 164.5. OK! So tabs width 700 with font 26 works.

   But modifying `Tabs` font sizing affects WeeklyModal too (3 labels, bw=225 → plenty). So: change `size: portrait ? (labels.length >= 5 ? 24 : labels.length === 4 ? 26 : 30) : 30`. Hmm, and the WeeklyModal has 3 labels at bw=225 with size 32 → "CONTRACTS" ~9 chars*17.6=158 < 225. Fine; but if I use 26 for length 3 too it's fine.

   Simpler: in portrait, cap the size so the label fits: compute `size = portrait ? Math.min(30, Math.floor((bw - 24) / (l.length * 0.62))) : 30`. Hmm, hacky but robust.

   Actually the cleanest: give `Tabs` a max label width awareness. Eh.

   Let me reconsider: is the close-button-over-STATS really a problem the user reported? They said "fix the freak file and freakdex it looks extremely bad". The STATS tab being covered by the close button is part of "looks extremely bad". Also the header text overlapping the tabs.

   Practical fix: pass `w = 700` for portrait DexModal tabs and lower the portrait tab font size so labels fit. And shift the header text down below the tab row? No — with tabs at y=100 span 38…162 and header at 138 → overlap. Move header to y=196 and badges to 232, strip to 280? Let's recompute the whole portrait column to keep gridTop reasonable:

   - tabs y=100, span 38…162
   - header y=196 (size 34 → 179…213)
   - badges y=234 (size 22 → 223…245)
   - stripY = 292
   - chipY = 356, chipH=72 → 320…392
   - chipY2 = 356+72+14 = 442 → 406…478
   - sortY = 442+36+22+42 = 542 → 500…584
   - gridTop = 542+42+24 = 608 → cells: ch = min(148, (1640-24-608-110)/12) = min(148, 898/12=74.8) = 74.8.

   Current gridTop=552 → ch=79.5. New 74.8. Slightly smaller. Acceptable.

   Hmm, but if I move the header down I lose grid space. Alternatively keep the header where it is and move only the *tabs* up: tabs at y=76, bh=124 → span 14…138. Then header at 138 → still touching. Move tabs to y = 60 → span -2…122. Off the top slightly. Hmm, tabs at y=70 → 8…132; header at 160 (size 34 → 143…177) → clear of tabs (132). Badge at 198. stripY = 252. chipY = 316 → 280…352; chipY2 = 402 → 366…438; sortY = 502; gridTop = 568.

   That's close to the current 552 and keeps the header near the top. But the tabs at y=70 span 8…132, and the close button is at 8…136 → the tabs' right edge (with width 700 → 850) is clear of the close (864+). 

   Hmm, but tab y=70 means they're very close to the window's top edge (content y=0 is the window top). Visually the tabs sit right under the top edge. In landscape the tabs are at y=100 with bh=70 → 65…135 — hmm, that's mid-height. The window title banner is at win-local y = -h/2+4 with a height-84 texture whose origin is (0.5, 48/height) → so the banner's top is at -h/2+4-42 = win-local -h/2-38 → above the window top? Hmm, the banner probably forms the top bar. So the content top (y=0) is below the banner. So tabs at y=70/100 are below the title bar.

   OK so in portrait, tabs at y=70 would be just under the title bar. Slightly tight but fine.

   Let me choose a cleaner approach: keep tabs at y=100 for both, and *move the header + everything down by the small amount needed*, and compensate by reducing chip gap. Ugh.

   Hmm, actually, hold on. Let me reconsider: is the header really overlapping the tabs? Portrait tabs: y=100, bh=124 → top=38, bottom=162. Header at y=138 with size 34 → the text is ~ 34*1.2 = 41 tall → 117…159. Tabs bottom 162. So the header text overlaps the tab buttons from 117…159. YES, definite overlap. That's a real visual bug ("looks extremely bad").

   Decision: place the header/badges BELOW the tab row and accept a slightly smaller grid. Actually wait — better idea: put the collection header text in the space to the LEFT of the tabs? No, tabs span the middle.

   Alternatively: reduce the portrait tab height from 124 to 96 (still a good tap target: 96 logical * 0.36 = 34.6 CSS px... below 44!). Hmm, at 0.361 cssScale, 96 → 34.7 CSS px. Not great but the tabs are wide. The comment says taller tabs on phones. Keep 124.

   OK: I'll go with moving the tabs up a bit AND the header below them. Let me finalize a portrait layout:
   - tabs y = 88, bh = 124 → span 26…150
   - header y = 188 (size 34)
   - badges y = 226 (size 22)
   - stripY = 286
   - chipY = 350, chipH = 72
   - chipY2 = 350+72+14 = 436
   - sortY = 436+36+22+42 = 536
   - gridTop = 536+42+24 = 602
   - ch = min(148, (1640-24-602-110)/12) = min(148, 904/12=75.3) = 75.3

   Landscape:
   - tabs y = 100, bh = 70 → 65…135
   - header y = 168 (currently 138) size 28 → 151…185. Clear of tabs (135). 
   - badges y = 202
   - stripY = 244 (was 216)
   - chipY = 300 (was 260), chipH = 54
   - chipY2 = 300+54+10 = 364
   - sortY = 364 + 27 + 16 + 33 = 440
   - gridTop = 440+33+18 = 491 (was ~... let me compute the old: chipY=260, chipY2=324, sortY=324+27+16+33=400, gridTop=400+33+18=451)
   - landscape rows = 72/12 = 6 → ch = min(100, (900-24-491-5*8)/6) = min(100, (900-24-491-40)/6 = 345/6=57.5) = 57.5. Hmm, that's small! Old: (900-24-451-40)/6 = 385/6 = 64.2.

   Hmm, 57 vs 64 — cells get smaller. Not great. The landscape window h=900 with 6 rows of 12 → each cell is small anyway.

   Hmm, is moving the header down by 30px worth 7px per cell? The overlap must be fixed.

   Alternative for landscape: the header at 138 with size 28 → 121…155 vs tabs bottom 135 → still overlaps by 14px. So yes it needs to move down to ≥ 152.

   OK, so ~+30 in landscape. Hmm, or shrink the header font. Let's just do it.

   Hmm, wait. Actually — what if instead I *remove the redundant header* and merge it into the badge line? E.g., one line: "Creature Collection  12 / 72  (17%)   •   BADGES 1 / 11". That saves a whole line and removes the overlap by placing a single line at y=170 (landscape) / y=196 (portrait), below the tabs. 

   That's cleaner and saves space. Let me do that: replace the two texts with one combined line.

   Combined: `Creature Collection  ${found} / ${COLLECTION_TOTAL}  (${pct}%)` and badges — two different colors though. Could use two texts on the same row: left-ish and right-ish. Hmm, simpler: one line with the collection text, and the badges text right-aligned at the same y.

   Let's do: 
   - text A: `${found} / ${COLLECTION_TOTAL} collected  (${pct}%)` centered-ish? 
   
   Actually let me keep it simple and readable:
   ```
   this.page.add(txt(scene, this.w/2, headerY, `Creature Collection   ${found} / ${COLLECTION_TOTAL}   (${pct}%)`, {size: portrait?34:28, color:'#ffffff'}));
   this.page.add(txt(scene, this.w - 40, headerY, `BADGES ${d.collectionAwards.length}/${COLLECTION_MILESTONES.length}`, {size: portrait?24:20, color:'#ffd84a'}).setOrigin(1, 0.5));
   ```
   But the badge at the right might collide with the "...(17%)" if the line is long. Width: portrait w=1000; text A at size 34 ~ 24 chars*18.7 = 449 → centered 500 → 275…725. Badge right-aligned at 960, width ~ 100 → 860…960. No overlap. Landscape w=1480: text A ~ 449 wide centered 740 → 515…965; badge at 1440, width ~90 → 1350…1440. OK.

   Hmm, but that's asymmetric-looking. Alternatively put the badge on the left: `txt(scene, 40, headerY, ...).setOrigin(0,0.5)`.

   Let me do: header (left-aligned at x=40) = "Creature Collection  12 / 72   (17%)" and right-aligned at w-40 = "BADGES 1 / 11". Both on the same row → saves a line and avoids the tab overlap. headerY = portrait ? 196 : 158. Landscape 158: size 28 → 141…175, tabs bottom 135 → clear by 6px. Make it 162 for safety.

   Then the strip moves: stripY = headerY + 56 (portrait) / +48 (landscape) → portrait 252, landscape 210.

   Hmm, but when a milestone is pending, the strip shows a label + CLAIM button at stripY: portrait 252, landscape 210. The claim button h=104 portrait → 200…304. And the label at `w/2-130` with wrap. OK.

   Then chips: portrait chipY = stripY + 72 = 324; landscape chipY = stripY + 60 = 270. Hmm, but when there's no pending milestone, the "next goal" bar is at stripY ± ... it uses stripY-30 and stripY+14. Fine.

   Wait, but there's a risk: the claim button (h=104, at stripY) vs the chip row. Portrait: strip 252, button 200…304; chipY 324 with chipH 72 → 288…360. Overlap 288…304! Hmm. Need chipY ≥ 304 + 12 = 316 → chipY = 324 gives gap 20. OK: 324 - 36 = 288 is the chip top; the button bottom is 304. Overlap 16px. Increase chipY to 340 → 304…376. Good.

   Let me lay out portrait:
   - tabs y=88 (span 26…150)
   - headerY = 196 (single row, size 34 → 176…216)
   - stripY = 252
   - chipY = 340, chipH = 72 → 304…376
   - chipY2 = 340+72+14 = 426 → 390…462
   - sortH = 84; sortY = 426+36+22+42 = 526 → 484…568
   - gridTop = 526+42+24 = 592
   - ch = min(148, (1640-24-592-110)/12 = 914/12 = 76.2)
   
   Grows the grid a bit vs 552's 79.5 → 76.2. Fine.

   Landscape:
   - tabs y=100 (span 65…135)
   - headerY = 162 (size 28 → 145…179)
   - stripY = 210
   - chipY = 268, chipH = 54 → 241…295
   - chipY2 = 268+54+10 = 332 → 305…359
   - sortH = 66; sortY = 332+27+16+33 = 408 → 375…441
   - gridTop = 408+33+18 = 459
   - ch = min(100, (900-24-459-40)/6 = 377/6 = 62.8)
   
   Old landscape gridTop 451 → ch 64.2. So 62.8 — negligible change. 

   Now the `stripY` for the "next goal" branch: `txt(scene, 48, stripY - 26, ...)` and bar at `stripY + 12`. Landscape: text at 184, bar at 222. Chips at 241. Bar height 24 → 210…234. OK.

   Portrait: text at stripY-30 = 222, bar at 264 → 252…276; chips 304. OK.

   Good.

2. Grid cell styling for unknown cells: make them read as "locked slots" rather than dead boxes:
   - card image: `setTint(owned ? 0xffffff : 0x241a44)` hmm, tint multiplies; panelTex 'card' is probably a mid-purple. Tint 0x241a44 would darken it. Then alpha owned?1:0.9.
   - stroke: owned → vcol width 4; unknown → 0x2a2050 width 2.
   - `???` in '#5c5580'.
   
   Let me keep it modest: unknown → tint 0x2b2150, alpha 0.9, stroke 0x3a2f66 width 3.
   
   Hmm, also `creatureThumb` with tintFill 0x150d29 shows a dark silhouette — that's fine.

   Actually the bigger visual problem might be that in portrait the cells are 76×~76 (ch=76, cw = (1000-60-5*10)/6 = (1000-110)/6 = 148 wide, 76 tall) → wide-short cells. Hmm cw=148 vs ch=76 → landscape-ish aspect. And the thumb is scaled by `Math.min(fitW/210, fitH/totalHeight)` with fitW = cw-22 = 126, fitH = ch-64 = 12?! For portrait `thumbH = ch - 64` = 76-64 = 12 → the creature thumb is squeezed to 12px tall! That's why it looks bad — the creature is invisible/tiny, leaving a mostly empty box with '???' text.

   That's the real issue! `thumbH = ch - (portrait ? 64 : 46)`. With ch=76 → 12. Terrible.

   Fix: make the portrait grid have fewer columns so cells are taller. E.g. portrait cols = 4 → 72/4 = 18 rows → ch = min(148, 914/18 = 50.8) — worse. Hmm, the portrait window just can't fit 72 cells with big cells.

   Alternative: make the portrait grid scrollable. That's a bigger change.

   Hmm. What does the dex grid need? 72 creatures. In portrait with a 1000-wide window, 6 cols × 148 wide cells. To make cells meaningful we need height ≥ ~120 → 12 rows × 130 = 1560 + gaps 110 = 1670 > available ~1000 (1640-592-24). So we'd need scrolling or fewer cells visible.

   Options:
   a) Reduce the portrait columns to 4 and make the window taller (h=1800): 18 rows → way too many.
   b) Add a scrollable grid (drag) — more code.
   c) Keep 6 cols but redesign the cell to be compact and legible at 76px: show only the creature silhouette (fit into the cell) + variant dot, no text unless owned. Actually with thumbH=12 it's broken; set thumbH = ch - (portrait?24:20) and place the name at the bottom overlapping slightly? With ch=76: thumbH = 52. Creature fit: min(cw-22)/210=0.6, 52/totalHeight(~300)=0.17 → scale 0.17 → width 210*0.17=36 → tiny.

   The fundamental issue: 72 cells don't fit legibly in a phone window.

   Given "fix the freakdex it looks extremely bad", maybe the best fix is to make the collection grid **scrollable** in portrait. Hmm, that's real work but it's the right fix.

   Alternatively: paginate by family? Or show only the selected tier's families?

   Hmm, wait. Let's reconsider the actual sizes. Portrait window w=1000, h=1640 (logical). Screen 1080x1920. Content area: y from gridTop (592) to h-24 (1616) = 1024 tall, 940 wide. 72 cells: with 6 cols → 12 rows → each row 1024/12 = 85 → cell 148x76 (with gap 10 → 75). Cell 148 wide 76 tall. A creature at scale 0.17 is unreadable.

   What if 9 cols? cw = (940 - 8*10)/9 = 95.6 → 8 rows → ch = (1024 - 7*10)/8 = 119 → cell 95x119. thumbH = 119-64 = 55 → scale = min((95-22)/210=0.35, 55/300=0.18) = 0.18. Still small.

   The creature art totalHeight ~300 and width ~210. To display a creature recognizably we need ~90x130. In a 1000x1024 area we could fit 6 cols x 6 rows = 36 cells of 148x160. So 72 needs 2 pages.

   **Pagination** is a clean, bounded solution: add page navigation (e.g., filter by "family" sets). Actually the existing tier filter already reduces the cell count. FAMILY_RARITIES — how many rarities? Let me check: `FAMILY_RARITIES` is a list of rarity values. 12 families across the rarities. With the ALL filter, 72 cells.

   Hmm. Scroll is the most flexible: make the grid a scrollable container masked to the content area, with a vertical drag. `Modal` dim swallows clicks... implementing drag scrolling inside a modal is doable: add an invisible interactive rectangle covering the grid area that handles pointermove to scroll, and make the cards non-interactive during drag? Conflicts with tap-to-open.

   Simpler: add PAGE buttons (◀ 1/2 ▶). 36 per page → 6 cols × 6 rows → cell 148×160 → readable! That's a straightforward change: slice cells into pages.

   Hmm, but is pagination "over-engineering"? The user says the dex looks extremely bad. A wall of tiny unreadable boxes IS bad. Pagination is a modest, targeted fix.

   Hold on though — is the portrait dex really showing 72 tiny cells? Let me verify by checking the screenshot `tmp-port390x844-dex.png`... I can't view it now (it's a file I could read as an image!). Actually I CAN read images with the Read tool. Let me do that to confirm before making big changes.

   Let me read the tmp screenshots to see the current state. Files: `audit/screenshots/tmp-*.png`. Let me list them.

Let me list the audit/screenshots dir.

Actually — more efficient: I'll just make a decision. Given the constraints, let me:
- Fix the header/tab overlap and the close-over-STATS (clear bugs).
- For the grid: reduce portrait cols to 5 and give cells more height? 5 cols → 15 rows → ch = (1024 - 14*10)/15 = 58.9. Worse.

Hmm no: fewer cols → more rows → shorter cells. More cols → fewer rows → taller cells but narrower. Optimal for creature aspect (210x300 → w/h 0.7): cell aspect should be ~0.7 in *logical* units after fitting. Let's optimize: cols c, cw = (940 - (c-1)*10)/c; rows r = ceil(72/c); ch = (1024 - (r-1)*10)/r. Creature scale s = min((cw-22)/210, (ch-64)/300) [portrait]. We want to maximize s.

c=9: cw=95.6, r=8, ch=(1024-70)/8=119.25 → s=min(0.35, 0.18)=0.18
c=10: cw=(940-90)/10=85, r=8 (ceil 7.2=8), ch=119.25 → s=min(0.30,0.184)=0.184
c=8: cw=(940-70)/8=108.75, r=9, ch=(1024-80)/9=104.9 → s=min(0.41,0.136)=0.136
c=12: cw=(940-110)/12=69.2, r=6, ch=(1024-50)/6=162.3 → s=min(0.225, 0.328)=0.225
c=12 gives s=0.225 → creature 47x67 px. Still small but the best. And with 12 cols the cells are 69 wide — the '???' text at size 20 wouldn't fit (needs ~40px, ok).

Hmm, c=12 → 69x162 tall skinny cells. Not great looking either.

Honestly the cleanest visual: 6 cols × 6 rows per page = 148x160 cells, creature scale = min(126/210=0.6, 96/300=0.32) = 0.32 → 67x96. Better. With pagination.

Hmm, but 148 wide vs creature 67 → lots of horizontal padding. Use fitW so that the creature can use more width: scale limited by height 96/300 = 0.32 → width 67. Fine, centered.

OK let me do pagination in portrait only? For landscape, 12 cols × 6 rows = 72 cells, cw=(1480-60-11*8)/12 = (1480-148)/12 = 111; ch = min(100, (900-24-459-40)/6=62.8) = 62.8 → cell 111x63 → thumbH = 63-46 = 17 → creature scale = min(89/210=0.42, 17/300=0.057) = 0.057!! Also broken!

So the landscape grid is ALSO broken (creature thumbs ~17px tall). The screenshot of the dex (not attached but described as "wall of dead purple boxes") confirms.

So the grid needs a real fix in both orientations. The root cause: `thumbH = ch - (portrait?64:46)` assumes ch ≥ ~140.

Given a window that must fit 72 cells, there's no way to have large cells without scrolling or pagination.

Decision: **Add pagination to the collection grid** (both orientations), with a page size that yields readable cells. Actually, hmm, pagination for a "collection" is common in mobile games (page 1/2/3).

Let me design:
- Available grid area: top = gridTop, bottom = h - 24, width 940 (w-60), left x0 = 30.
- Portrait: cols = 6, rows = 4 → 24 per page → 3 pages. cell cw = (940-5*10)/6 = 148.3; ch = (1024 - 3*10)/4 = 248.5 → cap at 200? cap `min(200, ...)`. With ch=200, 4 rows = 830 < 1024 → leaves 194 empty at the bottom → put the page nav there. Cell 148x200: thumbH = 200-64 = 136 → scale = min(126/210=0.6, 136/300=0.45) = 0.45 → creature 95x135. 
  Hmm, ch=200 and cw=148 → creature 95 wide fits.
  
  3 pages × 24 = 72. 

- Landscape: cols = 12, rows = 3 → 36 per page → 2 pages. cw = (1420-11*8)/12 = (1420-88)/12 = 111; ch = min(120, (900-24-459 - 2*8)/3 = (417-16)/3 = 133.7) → ch = 120. thumbH = 120-46 = 74 → scale = min((111-22)/210 = 0.42, 74/300 = 0.247) = 0.247 → 52x74. Hmm still smallish.
  Let's use cols=9, rows=4 → 36/page, 2 pages: cw = (1420 - 8*8)/9 = (1420-64)/9 = 150.7; ch = min(140, (417-3*8)/4 = 98.25) = 98.25 → thumbH = 52 → scale = min(128/210=0.61, 52/300=0.173) = 0.173. Worse (height-limited).
  
  The landscape grid height is the constraint: 417px for 6 rows (n=72/12) → 62 each. With 2 pages (3 rows) → 133 each. So cols=12, rows=3, ch=120, thumbH=74 → scale 0.247.
  To improve, reduce below 36/page: cols=8, rows=3 → 24/page → 3 pages. cw = (1420-7*8)/8 = 170.5; ch = min(150, 133.7) = 133.7 → thumbH = 87.7 → scale = min(148/210=0.7, 87.7/300=0.29) = 0.29 → 61x88. Better.

  Hmm, but the landscape grid area height is 417 which is small because gridTop=459. Hmm, actually why is the landscape window only 900 tall with 6 rows of 8? Let me reduce ch cap.

  Let me compute landscape with cols=12, rows=3, and place rows at the top of the grid area with ch = min(150, 133) = 133: cw=111 → scale = min(89/210=0.42, 74/300=0.247) = 0.247 → 52x74.
  With cols=8, rows=3: cw=170, scale=min(148/210=0.70, 87/300=0.29)=0.29 → 61x87.

  Let me pick a per-page count and grid so that both orientations look good:
  - Portrait: 6 cols × 4 rows = 24/page (3 pages). Cell 148×200 → creature 95×135.
  - Landscape: 8 cols × 3 rows = 24/page (3 pages). Cell 170×134 → creature 61×88.
  
  Landscape could be 4 rows: (417-3*8)/4 = 98 → thumbH 52 → scale 0.173. So 3 rows is better. With 3 rows and cell height 134, there's unused vertical space: 3*134 + 2*8 = 418 ≈ 417. 

  So 24 per page both ways, 3 pages. Consistent.

  Page nav UI: "◀  1 / 3  ▶" buttons at the bottom of the grid area, plus maybe a "Page 1/3" label. Buttons using `Button` (not round, but with label '◀'/'▶'). Round buttons would be nicer for arrows: `round: true` with label '◀'. Hmm, round buttons place the label below the circle (per Button: `if (o.round) this.label.setY(o.h/2+4)`). So round buttons with a label are odd. Use `icon`? There's no arrow icon necessarily. Let me check available icons... simpler: non-round buttons with labels '◀ PREV' and 'NEXT ▶'? Or just '1 / 3' text plus two buttons.

  Actually simplest and cleanest: page tabs as a row of small buttons "1 2 3"? Hmm.

  Actually — wait. Since the filter chips already allow narrowing, maybe a simpler fix: reduce visible cells by making the ALL filter show only... no.

  Hmm, hold on. Let me reconsider the whole thing. Maybe I'm overreaching. Let me re-read the user's complaint: "also fix the freak file and freakdex it looks extremly bad". 

  Given the screenshot of the freak dex isn't attached, but the previous session's diagnosis said: "header line overlaps the tab row" and "portrait STATS tab covered by close button" and "grid is a wall of 0.72-alpha purple boxes with tiny ???".

  So the visible problems: (1) header/tab overlap, (2) close over STATS, (3) rows of near-empty cells with tiny creatures.

  (3) is caused by thumbH. A minimal fix that dramatically improves (3): change the cell proportions so the creature is bigger — i.e., reduce cols so cells are taller. Wait no, that's backwards as computed. More cols = taller cells (since rows shrink).

  With 12 cols portrait: cw=69, r=6, ch=(1024-50)/6=162 → thumbH=98 → scale=min(47/210=0.22, 98/300=0.327)=0.22. So the creature is 47x66 in a 69x162 cell → mostly empty vertically.

  Hmm, so no column count makes the portrait grid good without pagination.

  Therefore pagination (or scroll) is needed. I'll implement pagination — it's ~20 lines.

  Actually, alternative to pagination that's even simpler: **start the grid paged by rarity tier**? No.

  Hmm, how about: keep all 72 cells but make the *cells* the right aspect and let the grid *scroll vertically* by dragging? Implementation: create the grid container, add a mask (content area rect), and add a drag handler on an interactive zone behind the cards. Dragging conflicts with the card pointerup (a tap that moves should not open). Phaser's `drag` events are separate; I can track `pointerdown` position and only open the modal if the pointer barely moved. Adds complexity.

  Pagination it is. Simple and robust.

  Design pagination:
  - `private pageIdx = 0;` (grid page)
  - Build cells; slice into pages of PAGE size.
  - Prev/Next buttons at the bottom of the grid area + a "PAGE n / m" label.
  - Reset pageIdx to 0 when the filter changes.

  Page size: portrait 24 (6 cols × 4 rows), landscape 24 (8 cols × 3 rows). Both 3 pages when 72 cells.

  But when a filter is applied (e.g. tier=rare → maybe 2 families × 6 = 12 cells) → 1 page. Fine — compute pages = ceil(n / pageSize).

  Cell size: 
  - portrait: cols=6, rows=4 → cw = (this.w - 60 - 5*gap)/6; ch = min(200, (gridH - 3*gap)/4)
  - landscape: cols=8, rows=3 → cw = (this.w - 60 - 7*gap)/8; ch = min(160, (gridH - 2*gap)/3)

  Where gridH = (this.h - 24) - gridTop - navH, navH = 90 (portrait) / 76 (landscape) reserved for the page nav.

  Let me compute:
  - portrait: gridH = (1640-24) - 592 - 96 = 928. cols=6: cw = (1000-60-50)/6 = 890/6 = 148.3. rows=4: ch = min(200, (928-30)/4 = 224.5) = 200. Cell 148×200. thumbH = 200-64 = 136 → scale = min((148-22)/210=0.6, 136/300=0.453) = 0.453. Creature 95×136. 
    4 rows × 200 + 3×10 = 830 ≤ 928. Nav at y = 592 + 830 + 40 = 1462 (portrait) → within h-24=1616. Good.
  - landscape: gridH = (900-24) - 459 - 84 = 333. cols=8: cw = (1480-60-56)/8 = 1364/8 = 170.5. rows=3: ch = min(160, (333-16)/3 = 105.7) = 105.7. Cell 170×106. thumbH = 106-46 = 60 → scale = min((170-22)/210 = 0.7, 60/300 = 0.2) = 0.2 → creature 42×60 in a 170×106 cell. Meh — height-limited.
    Try rows=2 → 16/page → 5 pages. gridH/2 → ch = min(160, (333-8)/2 = 162.5) = 160 → thumbH = 114 → scale = min(0.7, 0.38) = 0.38 → 80×114. Better. 2 rows × 8 = 16/page → 5 pages (72/16=4.5→5). Hmm 5 pages.
    Try cols=6, rows=2 → 12/page → 6 pages: cw = (1480-60-40)/6 = 230; ch=160; thumbH=114 → scale = min(208/210=0.99, 0.38)=0.38 → 80×114. Same creature size but bigger cells.
    cols=8, rows=3 with larger ch? gridH is the limit (333). To get 3 rows at 160 we need 3*160+2*8 = 496 > 333. So no.

    Hmm, the landscape grid area is short (333px) because gridTop=459 out of 900. That's because landscape has 2 chip rows + sort row + header stacked. In landscape, maybe put the filters on fewer rows (combine tier and variant chips into one row?) to free vertical space.

    Alternatively, in landscape reduce the chrome: header 162, strip 210, chips at 268 & 332, sort 408, gridTop 459. That's a lot for a 900-tall window. 

    Option: in landscape, put the sort button inline with the header row (right side) instead of its own row, and the two chip rows side by side? Hmm, they'd be too wide (6 tier chips + 9 variant chips).

    Let's instead combine: put the tier chips and variant chips in ONE row each but move the "Tap a freak for its file" text inline. Saves the sort row (33+16+18... ) hmm.

    Simpler: for landscape, set gridTop = 459 and use cols=8, rows=2 with ch=160 → 16/page → 5 pages. Or cols=12 rows=2 → 24/page → cw=111, ch=160, thumbH=114 → scale=min(89/210=0.42, 0.38)=0.38 → 80x114 in a 111x160 cell → looks decent.
    cols=12, rows=2, ch = min(160, (333-8)/2=162.5) = 160 → 2 rows = 328 ≤ 333. 
    Cell 111×160 with a 80×114 creature. Good enough, and 24/page → 3 pages, consistent with portrait!

    Let me double check thumbH = ch - 46 = 114, fitW = cw - 22 = 89 → scale = min(89/210, 114/300) = min(0.424, 0.38) = 0.38 → creature 79.8 wide × 114 tall, centered in 111×160. Name at ch-30 = 130, variant at ch-12 = 148. Creature bottom = (portrait?24:24) + thumbH = 24+114 = 138. Hmm the creature is drawn at `creatureThumb(scene, cw/2, (portrait?30:24) + thumbH/2, c, cw-22, thumbH)` → center y = 24 + 57 = 81, and the thumb sets position y = y + (totalHeight*s)/2 = 81 + 57 = 138 → the creature's bottom is at 138. The name at 130 → overlap!
    
    Hmm, `creatureThumb` returns a CreatureView positioned at `(x, y + totalH*s/2)`; the CreatureView's internal origin — the creature art is drawn around the container origin? In the RevealModal the creature is at (cx, stageY) and looks centered. So the CreatureView container origin is probably at the creature's center. So the creature spans `y ± totalH*s/2` = 81 ± 57 = 24…138. And the name text at ch-30 = 130 → overlaps the bottom 8px of the creature.

    In the current code `thumbH = ch - (portrait?64:46)` and the name at `ch - (portrait?40:30)`. So the reserved bottom band is 64 (portrait) / 46 (landscape) with the name at 40/30 from the bottom. For landscape: thumbH = ch-46, creature center at 24 + thumbH/2, bottom at 24 + thumbH = ch - 22; name at ch-30 → overlap again? Creature bottom = 24 + (ch-46) = ch-22; name at ch-30 → the name is *above* the creature's bottom → overlap of 8px.

    Hmm, so maybe the CreatureView's origin isn't center. Let me check CreatureView's build: `rig` container, and `creatureHeight` = sum of part heights. The container is at y with the rig inside... Let me check how CreatureView positions its rig, e.g. whether the rig is centered vertically or bottom-anchored.

    Let me read CreatureView.ts around the build to see.

    Actually, `creatureThumb` does `cv.setPosition(x, y + (cv.totalHeight * s) / 2)` from the given `y` (which is `(portrait?30:24) + thumbH/2`). So `y + totalH*s/2` — that suggests the container origin is at the *top* of the creature, so shifting down by half the height centers it in the band. Wait: they pass `y = top + thumbH/2` (the band center) and then position the container at `bandCenter + halfHeight` → so the container's origin must be at the creature's *top edge*... Hmm, if the container origin were the top, then placing it at bandCenter + halfHeight would put the creature from (bandCenter+halfHeight) to (bandCenter+halfHeight+fullHeight) — below the band. That's wrong.

    Unless `cv.totalHeight` is the height above the origin... Let me just read CreatureView.

Let me read the CreatureView build method.

I've spent a lot; let me read it.

Let me view a couple of key screenshots to confirm the current state: the dex (portrait + desktop) and the orders tab, plus the freak file.

Let me read the images: `p3-modal-port390x844-dex-collection.png`, `p3-l1366x768-freakdex.png`, `tmp-port390x844-orders.png`, `tmp-port390x844-dex.png`, `tmp-desk1600x900-file.png`.

I'll read 3-4 images.

Now I can see clearly:

1. **DexModal portrait**: The 4 tabs "COLLECTION / SECRETS / PARTS / STA..." — the STATS tab is cut off by the close button. The header "Creature Collection 0/72 (0%)" overlaps the tab row. The grid is a wall of "???" boxes with an empty cell (creature invisible — the silhouette tint 0x150d29 on a dark purple card is invisible). Yes, extremely bad.

2. **DexModal landscape (SECRETS tab)**: Actually the secrets tab looks decent. The tabs row shows only 3 tabs (SECRETS/PARTS/STATS) — wait, that's the SECRETS tab selected and COLLECTION is missing? Interesting — 4 tabs but only 3 shown. Hmm, the screenshot shows "SECRETS | PARTS | STATS" — the COLLECTION tab is missing! Because the badge... no. Hmm, maybe the screenshot was taken while the tab container... Actually more likely the first tab is off-screen to the left? No, they're centered.

Hmm wait, that's `p3-l1366x768-freakdex.png` which was the SECRETS tab. Tabs centred at w/2=740 with bw=224.5, total 940 → spans 270…1210 in content coords. The window is 1480 wide centered on a 1366-wide screen → fitScale = min(1, (1366-40)/1520 = 0.872, (768-40)/970 = 0.75) = 0.75. So the window is scaled 0.75 → 1110 wide on screen → x 128…1238. Tabs at content 270…1210 → window-local 270-740 = -470…470 → scaled 0.75 → -352…352 → screen 683±352 = 331…1035. In the screenshot the tabs appear at x ≈ 295…730 (of 1024 wide screenshot which represents 1366 → factor 0.75). 295/0.75 = 393... hmm whatever.

The visible tabs are SECRETS, PARTS, STATS — three tabs. So one tab is missing/off-screen. That means `bw` computed differently... Actually maybe the COLLECTION tab is there but "SECRETS" is drawn over it? Hmm, the leftmost visible is SECRETS. 

OH WAIT. I bet the tab widths exceed the given w and they overflow: `bw = min(300, (940 - 42)/4) = 224.5`, positions: bx = (i - 1.5)*(224.5+14) = i=0: -357.75; i=1: -119.25; i=2: +119.25; i=3: +357.75. So tabs centered → COLLECTION at content x 740-357.75 = 382 (leftmost). In the screenshot the leftmost tab starts at ~295/0.75/... ugh.

Hmm, the screenshot's leftmost tab is labeled "SECRETS" — and there's a big empty space to its left. So the COLLECTION tab is missing! Perhaps because in this screenshot the DexModal was opened on the SECRETS tab and `select(1)` set it green... but the button for COLLECTION should still exist.

Hmm, unless the first tab's color is green by default (i===0 → C.green) and the second tab is also green when selected. In the screenshot, SECRETS is green (selected) and the leftmost green button is... Actually maybe the leftmost visible green button IS the COLLECTION tab but with the label "SECRETS"? No.

Wait, look again: the tabs visible: a green wide button labeled "SECRETS", then "PARTS", then "STATS". And the green button is at x ~295-435. The modal's left edge is at ~128. So there's a gap of ~165 from the left edge to the first tab. If there were 4 tabs centered, the leftmost would start at content 270 → scaled: window-local -470 → screen offset -352 → 683-352 = 331 (screen coords) → in the 1024-wide screenshot at factor 1024/1366 = 0.75 → 331*0.75 = 248. Hmm, and the window left edge: 128 screen → 96 px in the screenshot. The tab row would span 248…908 in screenshot coords. The visible tabs span ~295…730. So the leftmost tab (COLLECTION) would be at ~248…415 — which is where "SECRETS" appears (295…435). 

So it seems the COLLECTION tab is rendered but shows "SECRETS"?! That can't be. Unless... the screenshot is from the SECRETS tab view where `this.tabs.select(1)` recolors button 1 to green and button 0 to 0x4a3a80. If COLLECTION were rendered it'd be dark purple at 248…415. But the screenshot shows a bright green "SECRETS" at ~295-435 and no dark purple tab to its left. So the COLLECTION tab is genuinely missing.

OH! I get it: maybe the harness sets the tab via `dex('secrets')` and the DexModal was constructed with... no.

Hmm, whatever. Actually — maybe the harness's `dex()` helper opens the modal and clicks... Actually possibly in that run the harness hid the "COLLECTION" tab? Unlikely.

Let me not worry; new screenshots will tell.

Actually, hmm, wait. I bet the issue is: `this.tabs.select(i)`... no.

Let me instead check the DexModal `show()` → `this.tabs.select(i)` and Tabs.select sets colors. Fine.

Actually! Maybe the reason: `new Tabs(scene, w/2, 100, ['COLLECTION','SECRETS','PARTS','STATS'], 940, ...)`. In landscape `portrait=false`, bw = min(300, (940-42)/4=224.5) = 224.5. Total = 940. Centered at 740. So span 270…1210. Yes 4 tabs.

In the screenshot, the modal's inner width: the window spans 96…928 in screenshot px → width 832 → /0.75 = 1109 ≈ 1110 = 1480*0.75. OK so content x=0 maps to 96 + (740-740)*0.75 = 96? Hmm: window center screen x = 683 → screenshot 512. Window spans 96…928 (screenshot) → content x=0 at screenshot 96, content x=1480 at 928. So scale = (928-96)/1480 = 0.562. Hmm, that's 0.75*0.75 = 0.5625. Right — screenshot 1024 wide for a 1366 viewport → 0.75, and the game canvas is scaled 0.75 → total 0.5625.

So content x=270 → screenshot 96 + 270*0.5625 = 96+152 = 248. content x=1210 → 96+681 = 777. So the tab row spans 248…777 in the screenshot. The visible green tab spans ~295…435 → content x = (295-96)/0.5625 = 354 to (435-96)/0.5625 = 602. That's tab width 248 ≈ 224.5*... hmm 248/0.5625 = 441?? No: 435-295 = 140 screenshot px → /0.5625 = 249 content px. But bw = 224.5. Close enough (my pixel estimates are rough).

Tab 0 center = content 740 - 357.75 = 382 → screenshot 96 + 382*0.5625 = 311. Tab 1 center = 740-119.25 = 621 → screenshot 445. So the observed green tab at 295…435 → center 365 → close to tab 0's center 311? or tab 1's 445? Center 365 is between. Ugh, my estimates are too rough.

Let me just re-take a fresh screenshot after the fixes. Moving on — I've confirmed the two clear bugs from the portrait dex screenshot: the STATS tab is covered by the close button (its label reads "STA" and is truncated), and the header overlaps the tab row.

3. **Orders tab**: hugely broken — customer faces (circles) appear at the card's left edge as big circles, the text is misplaced, and the SERVE/WAITING button floats. Exactly as diagnosed. Confirmed.

Now let me look at the freak file screenshot.

Actually, let me just look at `tmp-port390x844-file.png` and `tmp-desk1600x900-file.png` quickly to see the freak file, and `tmp-port390x844-storm.png` for the storm. Hmm, the storm in portrait — the banner wouldn't show. Let me check `tmp-port390x844-storm.png` to see if the pill covers the belt in portrait.

Let me read those two images.

Now I see clearly:

**FREAK FILE portrait**: The window is 860x1040, the creature is at stageY=500, and the text lines (Hint / Fuse the three...) appear right below. And there's a HUGE empty purple area from y~600 to 1040. Yes, extremely bad. Also the close button overlaps... the title banner is fine. And the glow rays behind the creature: the rays image (fx:glow) is huge. Actually the creature looks fine here.

So the freak file fix: reduce the window height and re-balance the layout — move the creature up, tighten spacing, keep the ratio. Also, for an unowned freak the silhouette is fully invisible (tinted 0x150d29 on a purple card) — the ray glow makes it visible-ish. Hmm, in the screenshot the silhouette is black-ish on a purple glow — visible. OK.

**Portrait storm**: the STORM pill is at the right of the second row (DAILY | 2x CASH | STORM 3s) — that looks fine, doesn't overlap the conveyor. And the second row is at y 130-175 in the screenshot (of 1024x... this is 464x1024 representing 390x844 → factor 1.19). The belt is at ~200-260. So the second row bottom ~180 vs belt top ~195. OK, no overlap here because the daily row is at y ~ 105-175.

Hmm, in the portrait storm screenshot the pill is on the second row at the right, level with DAILY and 2x CASH. So the pill doesn't block the belt. 

So bug (b) "text storm blocks the conveyor" must be the **banner** (MUTATION STORM! 3x MUTATIONS) which appears at y=420 portrait / 330 landscape. Let me verify landscape: y=330 → the banner spans 280…380. Belt at 250 (frame 236…332). So the banner covers the belt region 280…332. And in portrait y=420 spans 370…470; belt frame 316…412 → covers 370…412. So it covers the belt's bottom edge and hangs below.

Yes — the banner. Confirmed by geometry.

Wait, but the user says "text storm it blocks the conveyor". Also possible: the `stormOverlay` full-screen purple rect (alpha 0.12, ADD) — no, that's a subtle tint.

OK so the banner fix is right.

Hmm, but the banner is at y=420 portrait which is *below* the belt (belt 316…412) — so it covers the top of the FUSION LAB panel, not really the conveyor. Let me recompute: beltY=330; the Belt container's frame is drawn from y-14 to y+82 → 316…412. The banner at center 420, height 100 → 370…470. So it overlaps the belt's lower part (370…412) — yes, the conveyor's bottom band (the yellow/black hazard stripe). In the landscape screenshots the belt's hazard stripe is at ~250-270 of 900... 

Anyway: the banner definitely overlaps the belt. Fix by repositioning.

Now, let me also double check the landscape banner: y=330 → 280…380. Landscape beltY=250 → frame 236…332 → overlap 280…332 = the bottom half of the belt. Definitely blocking the conveyor.

Good.

Now let me plan all edits concretely and write them.

---

### Edit 1: `GameScene.showBanner`

```ts
  private showBanner(text: string, color: string, icon?: string) {
    const { width } = this.scale;
    const portrait = this.scale.height > width;
    // Never sit on the conveyor: on wide screens the announcement hangs in the gap
    // under the top bar, on phones the top bar already fills that gap so it drops
    // just below the belt instead.
    const y = portrait ? this.belt.y + 82 + 62 : this.belt.y - 14 - 62;
    ...
```
`this.belt.y` — is `Belt` a Container? `this.belt = new Belt(this, this.state, this.fx, 0, width, beltY)`. Let me confirm Belt extends Container with y=beltY. Let me grep quickly.

### Edit 2: `Tutorial.show`

### Edit 3: `DexModal` — tabs width, header, layout, grid pagination

### Edit 4: `CollectionDetailModal` — re-layout

### Edit 5: `WeeklyModal` — orderCard fix + tabs width

Let me check `Belt` class declaration and then start editing.

Also for the Dex grid pagination I need to add fields. Let me write the code.

Let me first check Belt.

Now applying the fixes. Starting with the STORM banner position.

Now the tutorial speech bubble layout.

I'll pick up the remaining two fixes (c: FREAKDEX/freak file polish, d: ORDERS cards). Let me first verify my earlier edits compiled and re-read the target sections.

Let me read more of the buildGrid and the rest.

Now let me read the WeeklyModal ORDERS section.

Now let's read the ordersTab and orderCard section — it's after ultimateCard. Let me look at lines 1599-1781.

Let me look at the current screenshots to judge the visual state before changing layout.

Let me view the key screenshots: tmp-port390x844-orders.png, tmp-port390x844-dex.png, tmp-port390x844-file.png.

Now I can clearly see the problems.

**ORDERS (bug d):** The cards are empty purple panels — the customer names ("Madame Gloom", "Data Wealth", "Barnaby") appear OUTSIDE/below the cards, the faces are floating circles at the far-left of the screen, and the button only renders for the last card. Exactly as diagnosed (double-offset).

**FREAKDEX (bug c):**
- Header "Creature Collection 0/72 (0%)" overlaps the tab row; "BADGES 0/11" overlaps too ("BADGES 0/11" is behind the tabs).
- "Next goal: Collect 25% of all freaks" at the strip, then the progress bar with "0%" overlapping the chip row (the bar is drawn at stripY+14 = 250, and it spans full width; the "0%" text at 250 and the chips start at 264 → the bar overlaps). Actually the bar looks fine just above chips.
- The grid is a wall of identical cells with tiny "???" (a 3-char ??? repeated 3 times) — super monotonous and dark. Yes, "extremely bad".
- The STATS tab is partially covered by the close button ("STA" visible).

Also I notice the grid cells each show "???" three times in a vertical stack (name + variant + ...?). Actually it shows "???" twice. And the creature thumb is invisible (tinted near black).

Now the FREAK FILE screenshot.

Now let me re-read the Modal/Tabs widget internals to get exact coordinates.

Confirmed:
- Close button: `Button(scene, w/2 - cs/2 - 8, -h/2 + cs/2 + 8, {w:cs,h:cs,round})` added to `win`. Win at (width/2, height/2), so in content coords that's `(w/2 - cs/2 - 8, cs/2 + 8)`. For DexModal w=1000: x = 500 - 64 - 8 = 428?? Wait cs=128 → x = 500 - 64 - 8 = 428, y = 64+8 = 72. Hmm that's center x 428 → spans 364…492. That doesn't match the screenshot where the X is at the far right (~x 928 in a 1000-wide window... in the screenshot the window spans the full 390px css → scaled).

Hmm wait. The window is scaled by fitScale. For portrait 390x844: canvas 1080x1920. DexModal w=1000, h=1640. fitScale = min(1, (1080-40)/(1000+40), (1920-40)/(1640+70)) = min(1, 1040/1040=1, 1880/1710=1.099) = 1. So no scaling. Win at canvas center (540, 960). Content coords (0,0) corresponds to window top-left = (540-500, 960-820) = (40, 140).

Close button center in content coords = (w/2 - cs/2 - 8, cs/2 + 8) = (500-64-8, 64+8) = (428, 72) in *win* coords. Since content is at (-w/2,-h/2) = (-500,-820) within win, win coords (428,72) → content coords (928, 892). Ah I see — the close button is added to `win` in win-space, not content-space. So in content coordinates it's at (428+500, 72+820) = (928, 892). 

So relative to content: close button center (928, 892) → spans x 864…992, y 828…956. But the window height is 1640, so y 828 is the middle! In the screenshot the close button is at the top-right of the window... 

Hold on. In the screenshot the FREAKDEX window: title banner at top, tabs, content, and X at top-right. The window occupies most of the 390x844 css screen. The X appears at roughly 15% from top. Let me recompute: content y for close = cs/2 + 8 = 72 in win space. Win space is centered at (540, 960) in canvas with origin at the window center. So win-space (0,0) = canvas (540,960). Close at win (428, 72) → canvas (968, 1032)?? That's below center. That can't be.

Oh wait, I mislabeled. `-o.h/2 + cs/2 + 8`: for h=1640 → -820 + 64 + 8 = -748. And `o.w/2 - cs/2 - 8` = 500-64-8 = 428. So close at win (428, -748) → content coords (428+500, -748+820) = (928, 72). ✓ Good — so close button in content coords: center (928, 72), spans x 864…992, y 8…136.

And the tabs at y=100 with bh=124 → 38…162, spanning x 30…970 (w=940 centered at 500). So overlap x 864…970, y 38…136. Confirmed STATS covered.

Fix: tabW portrait = 820, tabX = 40 + 410 = 450. Hmm, or center it: window inner region minus the close button. Simplest: `tabW = portrait ? 820 : 940; tabX = portrait ? 40 + tabW/2 : w/2`. → tabs 40…860. Close 864…992. ✓

Now with 4 tabs and tabW 820 → bw = (820-42)/4 = 194.5.

For WeeklyModal portrait: 3 tabs, tabW 820 → bw = (820-28)/3 = 264.

But wait — in the weekly orders screenshot, the tabs show "CONTRACTS | ORDERS | SPECIME" cut, with the X overlapping. Yes fix applies.

Hmm, but reducing tabW for weekly is a change beyond what's asked... but it IS part of "blocked by some big buttons" complaint potentially. The X covering SPECIMEN is clearly a bug. I'll fix it.

Now, the FREAK FILE (CollectionDetailModal):
- portrait w=860, h=1040. Content ends at ~ y=640 (hint text at 975/977 → wait: y starts at stageY+70 = 570; hint at 570, then y+=80 → 650 and second text at 650). So content ends ~665. Window h=1040 → 375px of empty violet. Also the share button at (124,124) is only in the owned branch; in the unowned branch shown in the screenshot, there's no share button. But the title at y=24 and subtitle at 82 - fine, no share button in the unowned case.

Wait, in the portrait screenshot the show button is absent (unowned). The title "NOT DISCOVERED YET"? No — the screenshot shows the title banner "FREAK FILE" and subtitle "COMMON • NORMAL" but no big title text "NOT DISCOVERED YET"... Hmm, look at the screenshot: below the FREAK FILE banner there's "COMMON • NORMAL" and then the silhouette. Where's the "NOT DISCOVERED YET"? It's at y=24 which collides with the title banner! The title banner occupies the top of the window (win-space y from 4-84). In content coords the title banner is at y ≈ 4. The modal's own title text is at y=24 → behind the banner. So the "NOT DISCOVERED YET" text is hidden behind the FREAK FILE banner. Confirmed bug — in the screenshot I see only "COMMON • NORMAL".

So for CollectionDetailModal, `this.text(cx, 24, ...)` is behind the title banner. The title banner in content coords spans roughly y = 4 - bannerHeight*(...) ... let's compute: banner image at win (0, -h/2+4) with origin (0.5, (48)/banner.height). So the banner's top is at -h/2+4 - 48*... hmm. Let me just say the banner occupies content y from about 4 to 4+84 = 88? Actually with origin y = (6+42)/height = 48/height, the image top edge = center_y - 0.5*height... no: origin (0.5, 48/H) means the point at 48px from the image's top is placed at the given y. So image top = y - 48, image bottom = y - 48 + H. With H=84 (buttonTex height 84?), top = (4-48) = -44, bottom = 40. Hmm that gives banner spanning content y -44…40. Wait o.h/2 = 820, so -o.h/2+4 = -816 in win space → content y = -816 + 820 = 4. So banner center-ish anchor at content y=4, spanning content y −44…40. So the top 40px of the window is the banner, and it overflows 44px above the window top (drawn outside, that's the "tab" look).

So content y=24 (title text) is inside the banner region → hidden. In other modals (Settings) content starts at y≈170+. So CollectionDetailModal's title at 24 is hidden.

Design fix for CollectionDetailModal:
- Reduce portrait h from 1040 → ~880 (content ~ up to 700 + margins).
- Move the name/subtitle below the banner: name at y≈120, subtitle at y≈176.
- stageY ~ 420.
- Share button: place it top-right within the window but below the banner and clear of the close button... The close button occupies content (864…992, 8…136) for w=860: close cs = max(108, 128) = 128 → x = w/2 - 64 - 8 = 430-72 = 358?? For w=860: x = 430 - 64 - 8 = 358 in win-space → content x = 358 + 430 = 788, spans 724…852. In the screenshot the X is at the right. Yes.

So the share button at (124,124) with size 140 → spans 54…194 x, 54…194 y. Title at y=120 spans... width of name text might be wide. They overlap. Move share button to bottom-right and shrink: e.g. at (w - 90, h - 90) size 96. Or place it next to the subtitle. I'll put it at bottom-right corner: content (w - 80, h - 80) with size portrait 104.

Let me define new CollectionDetailModal layout:

Portrait: w=860, h=900.
- title banner top.
- name text at (cx, 118) size 42.
- subtitle at (cx, 176) size 28.
- stageY = 430. glow at stageY-150 = 280.
- creature scale min(0.85, 340/totalHeight).
- y starts at stageY + 70 = 500.
  - owned: income at 500, then y += 54 → 554 variants count.
  - unowned: hint at 500 (wrap w-80 = 780), y += 80 → 580 second text.
- share button (owned only) at (w - 84, h - 84) size 104 → spans 740…844 x, 732…836 y. Load 900 → fine.

Hmm h=900 with content ending ~600 leaves 300 empty. Hmm. Let's compute more precisely: creature at stageY=430, totalHeight maybe ~500 unscaled → scale 340/500=0.68 → drawn height 340, centered at 430 → spans 260…600. Then income text at 500 — overlaps the creature feet (600)? The creature is drawn from its origin (ground at y=430? No: CreatureView origin is at feet (0,0) = ground) so it extends upward from 430 → 430-340 = 90 to 430. Good, feet at 430.

Then y = stageY + 70 = 500 → below the feet. OK.
- owned: income at 500 (size 34), variants at 554.
- unowned: hint at 500 (size 28, wrap 780 → could be 2 lines → spans 486…540), then second at 580.

So content bottom ≈ 600 (unowned) / 580 (owned). With h=900, bottom margin 300. Still a lot.

Let me make h=820 portrait:
- name 118, subtitle 176, stageY 420, creature top ~80, feet 420, income 490, variants 544, hint 490 (2 lines → 476…530), second 570. Bottom ~590 + margin → h=820 gives 230 margin. Hmm.

Actually it's fine for a modal to have some breathing room; the complaint was the *huge* empty field with content crammed at the top. Reducing 1040→820 cuts it a lot.

Hmm, better: increase the creature stage size and center content vertically. Let me make h = 880 portrait and place stageY = 470, with the info block after. Content bottom ~630, margin 250. Eh.

Alternatively reduce to h=780 and use stage scale 380.

Let me pick: portrait h = 820, w = 880. 
- name at y = 122
- subtitle at y = 180
- stageY = 430
- glow at 280
- creature scale min(0.85, 360/totalHeight)
- y = 500: owned income; then +58 → 558 variants
- unowned: hint at 500, +78 → 578 second
- share button at (w - 86, h - 86) = (794, 734) size 100 → 744…844 x, 684…784 y. Within 880 wide? 844 < 880 ✓, 784 < 820 ✓.

Hmm, but the creature's scale uses (portrait?400:340)/totalHeight — with stage 430 the creature top = 430 - min(360, ...). Fine.

Landscape: w=720, h=780 currently; content ends ~600 too → also empty. Screenshot? Let me check the landscape file. Actually the landscape window h=780 with content to ~600 → 180 margin, acceptable. Keep landscape mostly, but fix the title overlap (title at y=24 hidden behind banner at content y −44…40 for landscape too). Yes landscape has the same bug! Move title to 110, subtitle to 160, stageY 380 stays? Let me set landscape: name 112, subtitle 164, stageY = 372, glow at 250. Then y = 442. owned: income 442, variants 496. unowned: hint 442, second 512. h=780 → margin 250. Could reduce h to 700.

Let me check the landscape screenshot to see.

Let me read tmp-desk1366x768-file.png and tmp-port390x844-contracts.png quickly. Actually let me look at the desk file + contracts + also the tutorial screenshots to verify my earlier fixes.

Let me view a few.

Now I'll apply the fixes. Starting with the ORDERS card coordinate bug (`orderCard`) and the weekly tab row hidden by the close button.

Now orderCard.

Now the FREAKDEX tab row and layout.

Now the DexModal.collection() layout. Let me edit the header positions, strip, chips, grid cols, and cell styling.

Now the sort row + gridTop. Original:
```
const sortH = portrait ? 84 : 66;
const sortY = chipY2 + chipH / 2 + (portrait ? 22 : 16) + sortH / 2;
this.gridTop = sortY + sortH / 2 + (portrait ? 24 : 18);
```
Change portrait to sortH 76 and spacings (18/20). Also add the "9 cols portrait" change in buildGrid and the cell styling.

Now the grid: change cols portrait 6→9, and cell styling. Also thumbH.

Wait — careful about `chipRow`'s `avail = this.w - 80` while chips use `x0 = 40 + w/2`. For portrait that's fine.

Now edit buildGrid.

Wait, I need to double check: `creatureThumb` — what does it return and does it use tintFill-able images? It returns something with `.headImg` etc. Let me confirm creatureThumb signature. From summary: `creatureThumb` (605). Let me read around line 600-612.

Let me check the longest secret names so grid labels fit narrow portrait cells.

I need to reconsider the portrait grid (9 columns makes names wrap badly). Let me rewrite the collection layout coherently.

Now let me rewrite the block from the `const h` in the constructor through the grid, coherently.

First the constructor: h portrait 1760, landscape 960.

Now the collection header — merge the badge count onto the header row so it clears the tab row without eating grid space.

Now adjust the pending button height (84 → 78) and the "Next goal" offset, plus chipY/chipH/sortH. Let me view the region.

Now sort row: `const sortH = portrait ? 76 : 66;` → change portrait to 66 and spacing 16/18.

chipY2 = 320 + 64 + 12 = 396; sortY = 396 + 32 + 16 + 33 = 477; gridTop = 477 + 33 + 18 = 528.

Now revert the grid to 6 columns for portrait and adjust the label reserve.

gridTop portrait = 528. h = 1760. rows = 12. ch = min(148, (1760-24-528-110)/12) = 1098/12 = 91.5.

Labels: name at ch - (portrait ? 34 : 30); variant at ch - (portrait ? 12 : 12). thumbH = ch - (portrait ? 62 : 46) = 29.5 → creature thumb 29.5 tall in a 148 wide cell.

Hmm. With one text line for locked cells and two for owned. Let me reduce the reserve: thumbH = ch - (portrait ? 58 : 46) = 33.5. Name at ch-30 = 61.5 (size 18 → 53…70). Thumb: top pad 22, spans 22…55.5. gap ok (name top 53 vs thumb bottom 55.5 → 2.5 overlap, feet only). Variant at ch-11 = 80.5 (size 15 → 73…88). Bottom 88 < 91.5 ✓.

So: thumbH = ch - (portrait ? 58 : 46); thumb center y = (portrait ? 22 : 24) + thumbH/2; name at ch - (portrait ? 30 : 30), size portrait 18; variant at ch - (portrait ? 11 : 12), size portrait 15.

Let me now edit the grid block.

Now the FREAK FILE (`CollectionDetailModal`) — its title was hidden behind the banner and the window had a huge empty bottom half.

Now check: does `portraitOf` still get used? yes. Typecheck. Also `rarityCss` used. OK.

One concern: the share button in the owned branch — the income text is at y=594 (portrait) and variants at 648; share at h-74 = 726 with size 100 → 676…776. h=800 ✓. But is 800 reachable? The window content bottom margin = 24.

Landscape: h=700, share at 634 size 84 → 592…676. Info: y = 440+64 = 504, variants at 558 (size 24 → 546…570). Share top 592 → clear. ✓

Now, wait — in the landscape case, the window is 720 wide but the creature stage is centered; the title at y=106 with size 36 in a 720-wide window wraps at 640 — "NOT DISCOVERED YET" is 18 chars × ~20 = 360 → fits.

Now the vertical for portrait: creature at stageY=520, scale min(0.8, 300/total). If total ~500 → 0.6 → drawn 300 → spans 220…520. Title at 118 (size 42 → 97…139), subtitle 172 (152…192). Gap 192→220 = 28 ✓.

Now run typecheck.

Now let me verify visually. Checking whether the dev server is up.

Good, the server is up and the harness exists. Let me run it.

Note: the harness clears localStorage so collection = 0/72 (all locked). For the FREAK FILE it opens the first grid card (locked → NOT DISCOVERED YET). That's a decent test but I'd also like to test the owned case. Let me add a variant of the detail test that grants a family to see the owned layout (share button + income). Hmm — maybe simplest: after the dex, set `s.state.d.discovered`/`collections` so a family is found. That requires knowing the state shape. `familyFound(d, family)` reads from d... let me check collection.ts familyFound.

Actually, to keep it simple and quick, let me just run the harness as-is first and look at results; then decide if I need the owned case.

Let me run it.

Error: {"code":4008,"message":"Your requests have exceeded the quota."}

---

