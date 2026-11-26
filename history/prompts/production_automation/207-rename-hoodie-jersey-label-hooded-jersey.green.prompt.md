---
id: 207
title: Rename Hoodie Jersey label to Hooded Jersey
stage: green
date: 2026-11-26
surface: agent
model: claude-opus-5-5
feature: production_automation
branch: main
user: zija9452
command: (direct request)
labels: ["frontend", "wording", "xlsx", "hoodie"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - Frontend/my-app/app/docs/page.tsx
 - Frontend/my-app/app/home/page.tsx
 - Frontend/my-app/components/OptionDiagrams.tsx
 - Frontend/my-app/components/ProductionPlan.tsx
 - Frontend/my-app/components/UploadForm.tsx
 - Frontend/my-app/public/Mockup_Naming_Reference.xlsx
 - Frontend/my-app/public/Pattern_Naming_Reference.xlsx
 - Backend/scripts/docs/Mockup_Naming_Reference.xlsx
 - Backend/scripts/docs/Pattern_Naming_Reference.xlsx
tests:
 - npx tsc --noEmit (exit 0)
 - verify_xlsx.py 83/83
 - no cell in either workbook still reads "Hoodie Jersey"
---

## Prompt

acha mjhe frontedn me ye rkhna he , k Hoodie jersey likha he , ise Hooded Jersey kr do , sirf frontend k liye , or excel me bhi is ka Hooded Jersey kr do  , or hoodie wese hi rhe gi

## Response snapshot

Every user-visible "Hoodie Jersey" in the frontend now reads "Hooded Jersey": the
checkbox title, the form hint, the home page bullet, the docs page (names, needs,
missing), the OptionDiagrams label and its key (the key must match the docs option
name), and the ProductionPlan garment label and alert text. Left unchanged: the form
field `hoodie_jersey`, state variables, comments, and the backend. "Hoodie" is
unchanged. Changed 16 cells in the Mockup workbook and 5 in the Pattern workbook;
the public/ and docs/ copies are identical. One backend string,
illustrator_automation.py:2070, still says "Hoodie Jersey" in a warning; it was left
alone because the user asked for a frontend-only change.

## Outcome

- ✅ Impact: UI and downloadable sheets say Hooded Jersey; backend contract untouched
- 🧪 Tests: tsc clean, verify_xlsx 83/83
- 🔁 Next prompts: commit + push to redeploy; optionally the backend warning text

## Follow-up (same session): pattern workbook trimmed to two sheets

Prompts: "pattern me 5 sheets hen , samjh hi nhi a rha he yr ," and "baki delete kr do , jese read me ko , qk ye sb to docs me he hi na ?"

- Explained the five sheets: Pattern Names and Size Prefixes are what a designer uses
  every day; the other three are background.
- Checked the docs page before deleting anything. Chapter 05 already covers the size
  tag rules (all four steps), "nothing else needed inside a piece", and the 3pt
  outline. The one missing point was that notches and marks must stay smaller than
  the outline, because the outline is picked by area; it is now in page.tsx.
- Deleted Read Me, Size Tag Words and Inside a Piece from Pattern_Naming_Reference.xlsx
  (both copies, which are identical). The workbook had no data validations or defined
  names pointing at those sheets. A backup is in the session scratchpad.
- verify_xlsx.py now skips sheets that no longer exist, and runs 53/53. The Size Tag
  Words checks are gone with the sheet; tag behaviour is still covered by test_jsx and
  test_hard.
- Changed the docs download blurb to describe the two sheets that remain.

## Follow-up: Size Prefixes cut to three columns, generated from code

Prompts: "other sheet says?? mtlb ?" and "size prefix me other sheet says ka col he ? us ka pucha he , sirf is size me 3 cols de do , jo standard sizes k nam hen , dusra example , teesra other accepted names , or ye blkl code se match kren bs ,"

- The old "Other prefixes also found" column mixed spellings the order sheet accepts
  with names the pattern lookup actually tries. Some of them, such as Extra Small,
  Adult Med, Youth Lg, Ladies XS and W Med, are never probed in the pattern file.
- Rebuilt the Size Prefixes sheet from the shipped sizeAliases, using the new
  Backend/scripts/tests/size_aliases.js. It has three columns: Standard size name |
  Example | Other accepted names. There are 48 rows (adult XS-4XL, youth YXS-YXL, 1T-10T,
  1M-12M, the 12 women's sizes) plus a pass-through row. Both copies are identical.
- verify_xlsx.py: the Size Prefixes section now asserts that each row's third column
  equals sizeAliases[1:] in probe order, that the label is canonical, that the
  example is "<label> Front", and that every known size has a row. 150/150 pass.
- The docs page SIZE_WORDS third column had the same overclaims and was corrected to
  the probed names. tsc is clean.

## Follow-up: Pattern Names checked row by row against code

Prompts: "ab pattern ki pattern names bhi code k exact hen na ??" and "or excel bhi ?"

- Checked every row against _partLabelMap and resolvePartLabel (jsx:4631),
  partLabelAliases, findPatternPanel, isAccessory and the hoodie builders.
- Found: Hood, Border and Pocket are looked up as `sizeLabel + " Hood"` and so on
  (jsx:13563/13582/13595), using the STANDARD size name only, with no sizeAliases.
  A bare "sleeve" row's length detection (jsx:4662-4666) and the Full Button
  front/back scale link (jsx:4489) are also standard-name only.
- Updated Pattern Names rows 4, 8, 15, 17 and 18 (both copies) and the matching docs
  table rows. The docs had claimed "NO bare XL Sleeve fallback", but code does use
  one for a row with no length; that sentence was corrected.
- Code gap NOT fixed (reported to user): the pattern pre-flight
  _pattern_has_hoodie_objects accepts any group whose name contains "hood", but the
  render needs "<standard size> Hood". So "S Hood" passes pre-flight, then gets
  skipped with a warning.
- verify_xlsx 150/150; tsc clean. The first save hit a transient file lock and was
  retried.

## Follow-up: one-sheet pattern reference, 5XL/6XL, order template sizes

Prompts: "ab mjhe krna ye he k dono ko ek hi page pr krna he , jo xtra unnecessary row hon unhen delete kr do ,"; "nhi brabr me ho , example me real pattern names use kr lo , or sizes jo hen or brbr me hon mtlb ek cols add hoga"; "Any other size (e.g. 5XL) ... mtlb ??"; "lekin 6 xl tk to hm ne dia tha na data ? ya nhi ? code /"; "idhr 5xl 6xl de do , or order sheet me bhi yhi sizes fix kr do ,"; "or lekin me abhi ise deployed nhi kr skti hun , tm bs patter me and order sheet me de do na ye excat nam file me standard krn k liye"

- Pattern_Naming_Reference.xlsx is now one sheet, "Pattern Naming". It holds PART NAMES
  (A-C) and SIZE NAMES (E-G) side by side, with real example names. Dropped: the
  Section and Example-XL columns, the women's part rows, and the per-number
  toddler/month rows (collapsed into "1T to 10T" and "1M to 12M" template rows).
- verify_xlsx.py was rewritten for that layout. Size and part "other names" are
  checked against sizeAliases / partLabelAliases (size_aliases.js gained --parts), and
  template rows are expanded per number. A bug in the verifier was fixed: it assumed
  the first alias is the label, but partLabelAliases("Rib & Cuff") starts with "Cuff".
- 5XL/6XL in the code: main.py already knew them (plan order), but getFriendlySize,
  sizeAliases and the pre-flight passed them through unchanged. The code was changed
  to treat them like 4XL. The user then said this cannot be deployed now, so the code
  change was REVERTED. The patch was saved to the session scratchpad
  (5xl-6xl-sizes.patch), and the files now document only what the shipped code does:
  5XL and 6XL as exact standard names with no other spellings.
- Standard_Order_Template.xlsx (both copies): added a last sheet, "Sizes" (49
  standard sizes with Adult/Youth pattern file, each checked with getFriendlySize and
  isYouthPatternSize), an information-style dropdown on Orders!A3:A203, and READ ME
  item 10. The sheet was placed last because excel_service picks "Orders" by name and
  colors by "color" in the name. parse_order_excel still reads 5 orders and 3 colors.
- Pending: the 5XL/6XL rows, the 7XL pass-through example and the Rib & Cuff fix in
  the pattern sheet are blocked because the user has the file open in Excel. The
  script is staged as scratchpad/pattern_update.py.

## Follow-up: XL examples, Hood explainer, mockup workbook trimmed

Prompts: "Example me XL pr set kr do"; "{Size} Hood XL Hood Standard size name only - Adult XL Hood or S Hood is not found. , is ka kia mtlb ?"; "mockup me i think master list hi akm ki he baki checklist and read me kam ki nhi he ?"; "ok to man rkho bs is me bhi"

- All part-table examples in Pattern Naming now use XL (XL Front ... XL Pocket).
  verify_xlsx 154/154.
- Explained why Hood/Border/Pocket need the standard size name.
- Mockup_Naming_Reference.xlsx keeps only Master List. Read Me, Checklist and Reserved
  Names were deleted after confirming the docs page covers them: the per-option
  "missing" lines, chapter 04 "How a name is resolved", and the reserved-names list at
  page.tsx:81-83. The one Read Me point not covered elsewhere ("no size in the
  mockup") was added to the Master List title. No other cell referenced the deleted
  sheets, and the workbook had no data validations or defined names. Both copies are
  identical; a backup is in the scratchpad.

## Follow-up: sleeve rows rechecked

Prompts: "Right Sleeve ... Left Sleeve ... is ko check krn ais me SS right ls right left bhi to tha ?? or ye complete again check kro code jese hi , or koia dd missing??" and "ok ab kr doo ad d, or short me bta kia hua he"

- The alias lists match getSourceView (jsx:10130) and mockupHasBothSleeveSides
  (jsx:937) exactly.
- Added the missing rules to the Master List "Required when" column:
  - per-side printing needs a same-style pair
  - SS/LS forms are length-aware; full words are not
  - fallback is Sleeve, then logo
  - Half Sleeve is not a mockup name
  - Short Sleeve is tried first even for long sleeves, so a mockup should carry one
    length only
- Code gap reported, not fixed: a mockup with both Short Sleeve and Long Sleeve groups
  gives long-sleeve items the short design.

## Follow-up: Right/Left Sleeve removed from the pattern sheet

Prompts: "mtlb ?? pattern se do br ayen gi an sleeve ..."; "XL LS , XL SS , pattern me is trha naam ?"; "lekin pattern em left right to nhi dena , wo to hm mockup me hi den ge na , to pattern ki klayer se ye hta do ,"

- Confirmed that per-side sleeves reuse the single {Size} Short/Long Sleeve pattern piece
  (sleeve_side does not change the pattern lookup), and quantity is halved per side.
- Removed the {Size} Right Sleeve and {Size} Left Sleeve rows from the Pattern Naming
  part table. Why that is safe: the planner is told to always emit 'sleeve-short'
  (main.py:252), and is_sleeve only re-labels the length, so a sleeve-right/left
  plan item would come only from an LLM deviation. The Body panels header now says
  left/right designs come from the mockup. The docs "Sleeve when sides differ" row now
  says "Nothing extra".
- The user had edited the sheet in Excel: dropped the spacer column and the size
  Example column, and used "_" in some note cells. Those edits were kept, and
  verify_xlsx was adapted (size table in D-E; "_" read as empty). 121/121 pass; tsc
  is clean.
