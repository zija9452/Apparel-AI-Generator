"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Alert,
  CheckBox,
  Icon,
  Name,
  Panel,
  RadioDot,
  Requires,
  SectionHead,
  cn,
} from "./ui";
import type { JobResult } from "./types";
import { PLAN_API, agentFetch } from "@/lib/api";

/* --------------------------------------------------------------- atoms */

/** One file field's current selection.
 *
 *  The File objects are kept, not just their names: a name cannot be re-read,
 *  and re-reading is the only way to find out the file is still there. See
 *  isUnreadable below. */
type Picked = { label: string; files: File[]; stale?: boolean };

function FileDrop({
  name,
  label,
  hint,
  accept,
  required,
  multiple,
  icon,
  entry,
  onPick,
}: {
  name: string;
  label: string;
  hint: string;
  accept?: string;
  required?: boolean;
  multiple?: boolean;
  icon: ReactNode;
  entry?: Picked;
  onPick: (key: string, files: FileList | null) => void;
}) {
  const picked = entry?.label;
  const stale = entry?.stale;
  return (
    <div
      className={cn(
        "group relative rounded-xl border border-dashed bg-surface-2 p-4 transition-colors hover:border-brand/60 has-[:focus-visible]:border-brand has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/30",
        stale ? "border-warn/60" : "border-line-strong"
      )}
    >
      {/* The real input covers the whole card: click and drag-drop both work,
          and required/accept/name stay exactly as the backend expects. */}
      <input
        type="file"
        name={name}
        accept={accept}
        required={required}
        multiple={multiple}
        aria-label={label}
        onChange={(e) => onPick(name, e.target.files)}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
      />
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
            !picked
              ? "border-line bg-surface text-faint group-hover:text-brand"
              : stale
                ? "border-warn/40 bg-warn-soft text-warn-ink"
                : "border-ok/40 bg-ok-soft text-ok-ink"
          )}
        >
          {!picked ? icon : stale ? <Icon.Warn className="h-4 w-4" /> : <Icon.Check className="h-4 w-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">
            {label}
            {required ? (
              <span className="ml-1 text-danger">*</span>
            ) : (
              <span className="ml-1.5 text-2xs font-medium uppercase tracking-wide text-faint">
                optional
              </span>
            )}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{hint}</p>
          <p
            className={cn(
              "mt-1.5 truncate text-xs font-medium",
              !picked ? "text-faint" : stale ? "text-warn-ink" : "text-ok-ink"
            )}
          >
            {picked ?? "Click to browse, or drop the file here"}
          </p>
          {stale && (
            <p className="mt-1 text-xs font-medium leading-relaxed text-warn-ink">
              Saved again since you picked it - click here and select it once more.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Toggle({
  name,
  title,
  badge,
  children,
  requires,
  checked,
  onChange,
  nested,
}: {
  name?: string;
  title: string;
  badge?: string;
  children: ReactNode;
  requires?: ReactNode;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  nested?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface transition-colors has-[:checked]:border-brand/60 has-[:checked]:bg-brand-soft/40">
      <label className="flex cursor-pointer gap-3 p-4">
        <CheckBox
          name={name}
          value={name ? "true" : undefined}
          checked={checked}
          onChange={onChange}
          className="mt-0.5"
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink">{title}</span>
            {badge && (
              <span className="rounded-full border border-line bg-surface-2 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wide text-muted">
                {badge}
              </span>
            )}
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-muted">{children}</span>
          {requires && <Requires>{requires}</Requires>}
        </span>
      </label>
      {nested}
    </div>
  );
}

function Nested({ children }: { children: ReactNode }) {
  return (
    <div className="animate-fade-up border-t border-line/70 bg-surface-2/60 px-4 py-3">
      <p className="mb-2.5 text-2xs font-bold uppercase tracking-[0.16em] text-faint">
        Options for this mode
      </p>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function RadioCard({
  name,
  value,
  title,
  children,
  defaultChecked,
}: {
  name: string;
  value: string;
  title: ReactNode;
  children: ReactNode;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer gap-3 rounded-lg border border-line bg-surface p-3 transition-colors hover:border-line-strong has-[:checked]:border-brand/60 has-[:checked]:bg-brand-soft/50">
      <RadioDot name={name} value={value} defaultChecked={defaultChecked} className="mt-0.5" />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{children}</span>
      </span>
    </label>
  );
}

function CheckCard({
  checked,
  onChange,
  title,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer gap-3 rounded-lg border border-line bg-surface p-3 transition-colors hover:border-line-strong has-[:checked]:border-brand/60 has-[:checked]:bg-brand-soft/50">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
      />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{children}</span>
      </span>
    </label>
  );
}

function Section({
  step,
  title,
  hint,
  icon,
  children,
}: {
  step: string;
  title: string;
  hint: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4 px-5 py-6 sm:px-7">
      <SectionHead step={step} title={title} hint={hint} icon={icon} />
      {children}
    </section>
  );
}

/* ---------------------------------------------------- file freshness */

/** What to call each file field when an error has to name it. */
const FIELD_LABELS: Record<string, string> = {
  excel_file: "Orders Excel",
  mockup_ai: "Design Mockup",
  pattern_ai: "Adult Pattern",
  pattern_youth_ai: "Youth Pattern",
  logo_library_ai: "Logo Library",
  fonts: "Required Fonts",
};

/** True when a women's size is one of the YOUTH-graded ones (W-YXXS..W-YXL),
 *  as opposed to W-XS..W-2XL. `flat` is the cell uppercased with every space and
 *  punctuation already removed, so "W-YM", "WYM", "Women Youth M" and "Youth
 *  Women M" all arrive here as something this can read.
 *
 *  Every prefix that fits is tried rather than just the first, for the same
 *  reason _women_size does it in illustrator_automation.py: "WOMENSMALL" is
 *  "WOMENS" + "MALL" or "WOMEN" + "SMALL", and only the second reading is a size.
 *  A cell that is not a women's size at all matches nothing and returns false. */
function isWomenYouthSize(flat: string): boolean {
  for (const head of ["WOMENS", "WOMEN", "LADIES", "W"]) {
    for (const lead of ["", "YOUTH", "ADULT"]) {
      if (!flat.startsWith(lead + head)) continue;
      const rest = flat.slice(lead.length + head.length);
      if (!rest) continue;
      if (lead === "YOUTH" || rest.startsWith("YOUTH")) return true;
      // "WYM" / "WYXL" carry the Y instead of spelling the age word out.
      if (rest.length > 1 && rest[0] === "Y") return true;
    }
  }
  return false;
}

/** Sizes whose pattern pieces live in the YOUTH .ai rather than the adult one:
 *  YXS-YXL, the toddler codes 1T-10T, the infant months 1M-12M and the women's
 *  youth codes W-YXXS-W-YXL. The women's ADULT codes (W-XS..W-2XL) are cut from
 *  the adult file like every other adult size.
 *
 *  Mirrors is_youth_pattern_size in illustrator_automation.py and
 *  isYouthPatternSize in automate_production.jsx. This copy is deliberately
 *  LOOSER than those two: they run after the size has been collapsed to its
 *  canonical label, while this one sees the raw Excel cell ("Youth Small",
 *  "Toddler 4", "6 Months"), so it accepts the spelled-out age words too.
 *
 *  It only decides which upload field to INSIST on. The agent re-derives the
 *  same answer from the plan, and the pattern-piece pre-flight still has to
 *  find each panel, so a wrong guess here shows up as a clear error, never as
 *  a panel cut from the wrong pattern. */
function isYouthSize(raw: string): boolean {
  const s = raw.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
  if (/^(YXS|YS|YM|YL|YXL)$/.test(s.replace(/ /g, ""))) return true;
  if (/^[0-9]+ ?[TM]$/.test(s)) return true;
  if (isWomenYouthSize(s.replace(/ /g, ""))) return true;
  return /^(YOUTH|TODDLER|INFANT|BABY)\b/.test(s) || /\b(MONTHS?|TODDLER)$/.test(s);
}

/** Which pattern files the plan's sizes require. The Universal accessories
 *  group needs neither - its panels carry no size and are looked up in
 *  whichever file the order already has. */
function patternFilesNeeded(plan: { production_groups?: { size?: string }[] }) {
  let adult = false;
  let youth = false;
  for (const group of plan.production_groups ?? []) {
    const raw = String(group.size ?? "").trim();
    if (!raw || raw.toLowerCase() === "universal") continue;
    if (isYouthSize(raw)) youth = true;
    else adult = true;
  }
  return { adult, youth };
}

/** True when the browser can no longer read a file it was handed earlier.
 *
 *  A file input copies nothing. It hands over a reference - path, size and
 *  modification time as they were at the moment of picking - and the browser
 *  checks that snapshot against the disk when it finally reads. Saving over the
 *  file in Illustrator or Excel invalidates it, and the read then fails.
 *
 *  WHY THIS FUNCTION EXISTS: inside fetch() that failure arrives as a bare
 *  "TypeError: Failed to fetch", indistinguishable from a dead server - which
 *  is how a healthy backend used to get blamed for a re-saved pattern. Reading
 *  one byte here triggers the same check while we can still say what happened.
 */
async function isUnreadable(file: File): Promise<boolean> {
  try {
    await file.slice(0, 1).arrayBuffer();
    return false;
  } catch {
    return true;
  }
}

/** The keys of `picked` whose files no longer read back. */
async function findStale(picked: Record<string, Picked>): Promise<string[]> {
  const stale: string[] = [];
  for (const [key, entry] of Object.entries(picked)) {
    for (const file of entry.files) {
      if (await isUnreadable(file)) {
        stale.push(key);
        break;
      }
    }
  }
  return stale;
}

/** "A", "A and B", "A, B and C". */
function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** An error already phrased for a designer: its own heading and one line of
 *  advice. Anything thrown without them shows the message alone - a wrong
 *  guess at the cause is worse than no guess, which is exactly what the old
 *  hardcoded "check localhost:8765" line was.
 *
 *  `tone` is "warn" when the fix is in the designer's own hands - a re-saved
 *  file - and "danger" when something is actually broken. */
type Phrased = Error & { title?: string; hint?: string; tone?: "warn" | "danger" };

function fail(
  title: string,
  message: string,
  hint?: string,
  tone: "warn" | "danger" = "danger"
): never {
  const err: Phrased = new Error(message);
  err.title = title;
  err.hint = hint;
  err.tone = tone;
  throw err;
}

/* ---------------------------------------------------------------- form */

export default function UploadForm({
  onPlanGenerated,
  jobRunning = false,
}: {
  onPlanGenerated: (plan: JobResult) => void;
  /** A job from this session is still rendering. Illustrator can only build
   *  one order at a time, so a second start is blocked here as well as by the
   *  backend's own lock. */
  jobRunning?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  // Which half of the submit is in flight - the two take very different times
  // (a model call, then a local file copy), so saying which is honest feedback
  // rather than one spinner covering both.
  const [step, setStep] = useState<"plan" | "send" | null>(null);
  const [error, setError] = useState<Phrased | null>(null);
  const [logoEnabled, setLogoEnabled] = useState(false);
  const [fullButtonJerseyEnabled, setFullButtonJerseyEnabled] = useState(false);
  const [armholeMatchEnabled, setArmholeMatchEnabled] = useState(false);
  const [localTagEnabled, setLocalTagEnabled] = useState(false);
  // Armhole match corrections - any combination; none ticked = "auto".
  const [smSlideX, setSmSlideX] = useState(false);
  const [smSlideY, setSmSlideY] = useState(false);
  const [smResize, setSmResize] = useState(false);
  const sleeveMatchMode =
    [smSlideX && "horizontal", smSlideY && "vertical", smResize && "resize"]
      .filter(Boolean)
      .join("_") || "auto";
  const [hoodieEnabled, setHoodieEnabled] = useState(false);
  // Hoodie Jersey is the same garment without a Pocket, so an order is one or
  // the other and never both. Kept mutually exclusive here rather than left to
  // the backend: two checked boxes would silently render as one of them, and a
  // form that shows a state the job cannot have is the wrong place to find out.
  // Not radio buttons because "neither" (a normal jersey) is the default and
  // has to stay reachable.
  const [hoodieJerseyEnabled, setHoodieJerseyEnabled] = useState(false);
  const [picked, setPicked] = useState<Record<string, Picked>>({});

  const onPick = (key: string, files: FileList | null) => {
    setPicked((prev) => {
      const next = { ...prev };
      if (!files || files.length === 0) delete next[key];
      // A fresh pick is fresh by definition, so `stale` is simply not carried
      // over - re-selecting the file is what clears the warning.
      else
        next[key] = {
          label: files.length === 1 ? files[0].name : `${files.length} files selected`,
          files: Array.from(files),
        };
      return next;
    });
  };

  // The picked files, reachable from an event handler that was registered once.
  const pickedRef = useRef(picked);
  useEffect(() => {
    pickedRef.current = picked;
  }, [picked]);

  // Re-check every selection whenever this tab comes back to the front. The
  // designer leaves to save the pattern in Illustrator and comes back; that
  // round trip is exactly when a selection goes stale, so it is exactly when
  // to look - long before the Generate button is pressed.
  useEffect(() => {
    let checking = false;
    const recheck = async () => {
      if (checking || document.visibilityState !== "visible") return;
      checking = true;
      try {
        const stale = await findStale(pickedRef.current);
        setPicked((prev) => {
          let changed = false;
          const next: Record<string, Picked> = {};
          for (const [key, entry] of Object.entries(prev)) {
            const isStale = stale.includes(key);
            if (!!entry.stale !== isStale) changed = true;
            next[key] = !!entry.stale === isStale ? entry : { ...entry, stale: isStale };
          }
          return changed ? next : prev; // same object = no re-render
        });
      } finally {
        checking = false;
      }
    };
    window.addEventListener("focus", recheck);
    document.addEventListener("visibilitychange", recheck);
    return () => {
      window.removeEventListener("focus", recheck);
      document.removeEventListener("visibilitychange", recheck);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStep(null);

    const formData = new FormData(e.currentTarget);

    try {
      // Before anything leaves this machine: are the files still the files?
      // Illustrator or Excel was very likely used between picking and pressing
      // Generate, and a re-saved file cannot be read from the old reference.
      const stale = await findStale(picked);
      if (stale.length) {
        setPicked((prev) => {
          const next = { ...prev };
          for (const key of stale) if (next[key]) next[key] = { ...next[key], stale: true };
          return next;
        });
        const named = stale.map((key) => `${FIELD_LABELS[key] ?? key} (${picked[key].label})`);
        const many = stale.length > 1;
        fail(
          many ? "Those files changed after you picked them" : "That file changed after you picked it",
          `${joinList(named)} ${many ? "were" : "was"} saved again after being selected, so the browser can no longer read ${many ? "them" : "it"}.`,
          "Nothing was uploaded - this is your browser, not the backend. Click the highlighted field above and select the file again; the newly saved version will be used.",
          "warn"
        );
      }

      // Ask before uploading, not after. The agent rejects a second job with a
      // 409 either way, but the multipart body - pattern.ai alone is ~135MB -
      // is fully transferred before the handler ever runs. This also covers the
      // case `jobRunning` cannot see: a page refresh mid-job, which wipes the
      // browser's own state while the agent keeps rendering.
      const busy = await agentFetch("/jobs/running")
        .then((r) => r.json())
        .then((d) => d.job_id as string | null)
        .catch(() => null); // agent unreachable - AgentStatus already says so
      if (busy) {
        throw new Error(
          `Job "${busy}" is still running. Illustrator can only build one order at a time - wait for it to finish, or stop it, then start this one.`
        );
      }

      // STEP 1 - the cloud plans. Only the Excel and the checkboxes go; a few
      // hundred KB, twenty seconds or so with the model call.
      setStep("plan");
      const planForm = new FormData();
      planForm.append("excel_file", formData.get("excel_file") as File);
      for (const [key, value] of formData.entries()) {
        if (key === "excel_file" || key === "mockup_ai" || key === "pattern_ai") continue;
        // The youth pattern is the same ~135MB class of file as the adult one
        // and the planner has no use for either - keep it off the network with
        // the rest of the .ai files.
        if (key === "pattern_youth_ai") continue;
        if (key === "logo_library_ai" || key === "fonts") continue;
        planForm.append(key, value);
      }

      const planRes = await fetch(PLAN_API, { method: "POST", body: planForm }).catch(() =>
        fail(
          "The order sheet could not be sent",
          "The request for a production plan never reached this site's own server.",
          "This one is the network, not the agent - check the connection and try again."
        )
      );
      if (!planRes.ok) {
        const err = await planRes.json().catch(() => ({}));
        throw new Error(err.detail || "Could not read the order sheet and build a plan.");
      }
      const { production_plan: plan } = await planRes.json();

      // THE PATTERN FILES THIS ORDER'S SIZES REQUIRE. Checked here, between the
      // plan and the upload, because this is the first moment the sizes are
      // known and the last moment before ~270MB of .ai is copied across. The
      // agent enforces the same rule from the same plan; this only spares the
      // designer a transfer that would have been rejected.
      const need = patternFilesNeeded(plan);
      const hasAdult = (formData.get("pattern_ai") as File | null)?.size;
      const hasYouth = (formData.get("pattern_youth_ai") as File | null)?.size;
      if (!hasAdult && !hasYouth) {
        fail(
          "No pattern file selected",
          "Every order needs at least one pattern file.",
          "Pick the Adult Pattern, the Youth Pattern, or both - whichever ones this order's sizes are cut from.",
          "warn"
        );
      }
      const missing: string[] = [];
      if (need.adult && !hasAdult) missing.push("Adult Pattern");
      if (need.youth && !hasYouth) missing.push("Youth Pattern");
      if (missing.length) {
        const sizes = (plan.production_groups ?? [])
          .map((g: { size?: string }) => String(g.size ?? ""))
          .filter((s: string) => s && s.toLowerCase() !== "universal");
        fail(
          `${joinList(missing)} not selected`,
          `This order contains ${sizes.join(", ")}, so it needs ${joinList(missing)}.`,
          "Nothing was uploaded. Add the missing file above and press Generate again - or remove those sizes from the order sheet.",
          "warn"
        );
      }

      // STEP 2 - the agent renders. THE .ai FILES GO HERE, NOT TO THE CLOUD.
      // This is a copy from one folder to another on the same machine, which
      // is why a 135MB pattern costs nothing.
      setStep("send");
      const jobForm = new FormData();
      jobForm.append("job_name", formData.get("job_name") as string);
      jobForm.append("plan_json", JSON.stringify(plan));
      // Only the files that were actually picked: an empty file input still
      // appears in FormData as a zero-byte File, and the agent reads a name-less
      // upload as "not given".
      if (hasAdult) jobForm.append("pattern_ai", formData.get("pattern_ai") as File);
      if (hasYouth) jobForm.append("pattern_youth_ai", formData.get("pattern_youth_ai") as File);
      jobForm.append("mockup_ai", formData.get("mockup_ai") as File);
      const logo = formData.get("logo_library_ai");
      if (logo instanceof File && logo.size > 0) jobForm.append("logo_library_ai", logo);
      for (const font of formData.getAll("fonts")) {
        if (font instanceof File && font.size > 0) jobForm.append("fonts", font);
      }

      const jobRes = await agentFetch("/jobs", { method: "POST", body: jobForm }).catch(() =>
        fail(
          "The agent did not answer",
          "The plan was built, but the files could not be handed to the agent on this PC.",
          "Check that the agent is running on localhost:8765 - the status panel above shows it - then try again. If a file was re-saved in the last few seconds, select it again first."
        )
      );
      if (!jobRes.ok) {
        const err = await jobRes.json().catch(() => ({}));
        throw new Error(err.detail || "The agent could not start the job.");
      }
      const job = await jobRes.json();
      onPlanGenerated({ ...job, production_plan: plan });
    } catch (err) {
      // A phrased error carries its own heading and advice. Anything else is
      // shown as its message alone - deliberately with no cause attached, so
      // that an unknown failure stops accusing whichever service was guessed.
      setError(err instanceof Error ? (err as Phrased) : new Error(String(err)));
    } finally {
      setLoading(false);
      setStep(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate={false}>
      <Panel className="overflow-hidden">
        {/* --------------------------------------------- 1 · job name */}
        {/* Deliberately the FIRST thing on the form: the name decides the job
            folder, the render folder inside it and the job id, so the user
            names the order before touching anything else. */}
        <Section
          step="01"
          title="Job name"
          hint="Name this order first - everything it produces is filed under this name."
          icon={<Icon.Type className="h-4 w-4" />}
        >
          <div>
            <label htmlFor="job_name" className="mb-1.5 block text-sm font-semibold text-ink">
              Order Name{" "}
              <span className="text-2xs font-medium uppercase tracking-wide text-brand">
                required
              </span>
            </label>
            <input
              id="job_name"
              type="text"
              name="job_name"
              required
              autoFocus
              maxLength={60}
              placeholder="e.g. Kings Club Order"
              className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-ink placeholder:text-faint focus:border-brand focus:bg-surface focus:outline-none"
            />
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Names the job folder, the render folder inside it and the download. Spaces and
              punctuation become <code>_</code>; a repeated name gets a <code>-2</code> suffix so an
              earlier job is never overwritten.
            </p>
          </div>
        </Section>

        <div className="h-px bg-line" />

        {/* ------------------------------------------------ 2 · files */}
        <Section
          step="02"
          title="Production files"
          hint="The three files every job needs, plus any fonts the mockup uses."
          icon={<Icon.Upload className="h-4 w-4" />}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <FileDrop
              name="excel_file"
              label="Orders Excel"
              hint=".xlsx, one row per piece"
              accept=".xlsx"
              required
              icon={<Icon.Sheet className="h-4 w-4" />}
              entry={picked["excel_file"]}
              onPick={onPick}
            />
            <FileDrop
              name="mockup_ai"
              label="Design Mockup"
              hint=".ai, the test print with named layers"
              accept=".ai"
              required
              icon={<Icon.Shirt className="h-4 w-4" />}
              entry={picked["mockup_ai"]}
              onPick={onPick}
            />
            {/* Adult and youth are graded in separate .ai files, so NEITHER is
                marked required: an order can be adult-only, youth-only, or
                both. Which ones this order actually needs is decided from its
                own sizes once the plan comes back - see patternFilesNeeded. */}
            <FileDrop
              name="pattern_ai"
              label="Adult Pattern"
              hint=".ai, graded cut pieces - XS and up"
              accept=".ai"
              icon={<Icon.Pattern className="h-4 w-4" />}
              entry={picked["pattern_ai"]}
              onPick={onPick}
            />
            <FileDrop
              name="pattern_youth_ai"
              label="Youth Pattern"
              hint=".ai, youth YXS-YXL, women's youth W-YXXS-W-YXL, toddler 1T-10T, months 1M-12M"
              accept=".ai"
              icon={<Icon.Pattern className="h-4 w-4" />}
              entry={picked["pattern_youth_ai"]}
              onPick={onPick}
            />
            <FileDrop
              name="fonts"
              label="Required Fonts"
              hint="Any font the mockup uses that isn't installed on this PC"
              multiple
              icon={<Icon.Type className="h-4 w-4" />}
              entry={picked["fonts"]}
              onPick={onPick}
            />
          </div>

          <div>
            <label
              htmlFor="user_instructions"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Special instructions{" "}
              <span className="text-2xs font-medium uppercase tracking-wide text-faint">
                optional
              </span>
            </label>
            <input
              id="user_instructions"
              type="text"
              name="user_instructions"
              placeholder="e.g. Short Sleeve / Long Sleeve"
              className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-ink placeholder:text-faint focus:border-brand focus:bg-surface focus:outline-none"
            />
          </div>
        </Section>

        <div className="h-px bg-line" />

        {/* ----------------------------------------- 3 · garment type */}
        <Section
          step="03"
          title="Garment type"
          hint="Leave all off for a normal jersey. Each type adds its own pieces and its own matching options. Hoodie and Hooded Jersey are the same garment with and without a pocket, so only one of the two can be on."
          icon={<Icon.Shirt className="h-4 w-4" />}
        >
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Extra parts</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Check only the parts this order includes. They are added to the plan and looked up in
              the pattern/mockup files.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { name: "include_placket", label: "Placket" },
                { name: "include_twill_tape", label: "Twill Tape" },
                { name: "include_tukdi", label: "Tukdi" },
              ].map((p) => (
                <label
                  key={p.name}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong has-[:checked]:border-brand/60 has-[:checked]:bg-brand-soft has-[:checked]:text-brand-ink"
                >
                  <CheckBox name={p.name} value="true" />
                  {p.label}
                </label>
              ))}
            </div>
          </div>

          <Toggle
            name="full_button_jersey"
            title="Full Button Jersey"
            checked={fullButtonJerseyEnabled}
            onChange={(e) => setFullButtonJerseyEnabled(e.target.checked)}
            requires={
              <>
                Mockup groups named <Name>Front Left</Name> and <Name>Front Right</Name>.
              </>
            }
            nested={
              fullButtonJerseyEnabled ? (
                <Nested>
                  <Toggle
                    name="full_button_center_match"
                    title="Center design match"
                    requires={
                      <>
                        A group/layer named exactly <Name>Center</Name> in the mockup, with the same
                        name on both sides.
                      </>
                    }
                  >
                    Joins a design that crosses the button placket seam so it lines up across
                    Front Left and Front Right.
                  </Toggle>

                  <Toggle
                    name="full_button_front_back_match"
                    title="Front/Back stripes match"
                    requires={
                      <>
                        A shape whose name starts with <Name>Match_</Name>, present on{" "}
                        <strong>both</strong> Front Left and Back. Front Left is measured,
                        Back is adjusted. If the name is missing the job still runs and Back
                        is left alone.
                      </>
                    }
                  >
                    Aligns the Back stripes design to the position of Front Left&apos;s /
                    Right&apos;s stripes.
                  </Toggle>

                  <Toggle
                    name="full_button_pattern_match"
                    title="Pattern seam match"
                    requires={
                      <>
                        A group/layer named exactly <Name>Pattern</Name> on both sides, with no
                        size-guessing fallback, so the name must be exact.
                      </>
                    }
                  >
                    Shifts the striped/background pattern on Front Left and Front Right so it
                    stays continuous across the placket seam.
                  </Toggle>
                </Nested>
              ) : null
            }
          >
            Front is two separate pieces (Front Left / Front Right) and adds a Patti (button
            strip) sized per size.
          </Toggle>

          <Toggle
            name="hoodie"
            title="Hoodie"
            checked={hoodieEnabled}
            onChange={(e) => {
              setHoodieEnabled(e.target.checked);
              // One garment per order: turning this on clears Hoodie Jersey.
              if (e.target.checked) setHoodieJerseyEnabled(false);
            }}
            requires={
              <>
                Pattern: a <Name>Hood</Name> group (with <Name>Left</Name>/<Name>Right</Name>{" "}
                children), a <Name>Pocket</Name> and a <Name>Border</Name>. Mockup:{" "}
                <Name>Outside Hood</Name> / <Name>Inside Hood</Name> groups (each with
                Left/Right children) and a Border design group. Missing any of these pauses the
                job before it starts.
              </>
            }
            nested={
              hoodieEnabled ? (
                <Nested>
                  <Toggle
                    name="hoodie_center_design_match"
                    title="Hood center design match"
                    requires={
                      <>
                        In the mockup&apos;s <Name>Outside Hood</Name> group, name the shared
                        design <Name>Center</Name> in <strong>both</strong> the Right and Left
                        halves. The Right one is kept and re-centered across the seam. Missing
                        either pauses the job. Inside Hood is not matched.
                      </>
                    }
                  >
                    Lines up a design that crosses the hood&apos;s center seam across the
                    Outside Hood&apos;s two halves, using a <strong>19mm</strong> simulated
                    sewing overlap (14mm sewing + the 5mm gap), the same for every size. The
                    exported cut pieces keep the pattern&apos;s own shape and orientation.
                  </Toggle>
                </Nested>
              ) : null
            }
          >
            Runs the normal Front/Back/Sleeve flow and additionally builds Outside Hood, Inside
            Hood, Border and a Pocket.
          </Toggle>

          <Toggle
            name="hoodie_jersey"
            title="Hooded Jersey"
            badge="No pocket"
            checked={hoodieJerseyEnabled}
            onChange={(e) => {
              setHoodieJerseyEnabled(e.target.checked);
              // One garment per order: turning this on clears Hoodie.
              if (e.target.checked) setHoodieEnabled(false);
            }}
            requires={
              <>
                Pattern: a <Name>Hood</Name> group (with <Name>Left</Name>/<Name>Right</Name>{" "}
                children) and a <Name>Border</Name>. Mockup: <Name>Outside Hood</Name> /{" "}
                <Name>Inside Hood</Name> groups (each with Left/Right children) and a Border
                design group. <strong>No Pocket is needed</strong> in either file. Missing any of
                the rest pauses the job before it starts.
              </>
            }
            nested={
              hoodieJerseyEnabled ? (
                <Nested>
                  <Toggle
                    name="hoodie_jersey_center_design_match"
                    title="Hood center design match"
                    requires={
                      <>
                        In the mockup&apos;s <Name>Outside Hood</Name> group, name the shared
                        design <Name>Center</Name> in <strong>both</strong> the Right and Left
                        halves. The Right one is kept and re-centered across the seam. Missing
                        either pauses the job. Inside Hood is not matched.
                      </>
                    }
                  >
                    Lines up a design that crosses the hood&apos;s center seam across the
                    Outside Hood&apos;s two halves, using a <strong>19mm</strong> simulated
                    sewing overlap (14mm sewing + the 5mm gap), the same for every size. The
                    exported cut pieces keep the pattern&apos;s own shape and orientation.
                  </Toggle>
                </Nested>
              ) : null
            }
          >
            The same garment as Hoodie, without the pocket. Runs the normal Front/Back/Sleeve
            flow &mdash; short or long sleeve &mdash; and additionally builds Outside Hood,
            Inside Hood and Border. No Pocket is built, so the Local Tag also stays at its
            normal position instead of being shifted clear of one. Like Hoodie, the neck panel
            is dropped (the hood covers it), one Rib &amp; Cuff is added per size, and sleeves
            default to long unless the Special Instructions or the Excel <Name>Sleeve</Name>{" "}
            column say otherwise.
          </Toggle>
        </Section>

        <div className="h-px bg-line" />

        {/* ------------------------------------ 4 · scaling & matching */}
        <Section
          step="04"
          title="Design placement & seam matching"
          hint="How the mockup art is fitted onto each panel, and which seams have to line up when the pieces are sewn."
          icon={<Icon.Ruler className="h-4 w-4" />}
        >
          {/* Job-wide: applies to Full Button Jersey, Hoodie and normal jerseys alike. */}
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Design scaling</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              How the mockup design is fitted onto each pattern panel. Applies to every job type:
              Full Button Jersey, Hoodie and normal jerseys.
            </p>
            <div className="mt-3 space-y-2.5">
              <RadioCard
                name="design_scale_mode"
                value="height"
                defaultChecked
                title={
                  <>
                    Height scales proportionally only{" "}
                    <span className="font-normal text-faint">(default)</span>
                  </>
                }
              >
                One scale amount, taken from height, applied to both directions, so the design
                keeps its original proportions and is centered on the panel. Anything wider than
                the panel is trimmed at the panel edge. On a Full Button Jersey, Front Left,
                Front Right and Back share one common scale (driven by Back) so the three panels
                stay consistent across the placket seam.
              </RadioCard>
              <RadioCard
                name="design_scale_mode"
                value="height_sides"
                title="Height scales proportionally, sides kept perfect"
              >
                The same proportional height fit, and then any Front or Back artwork you marked{" "}
                <Name>side</Name> in the mockup is moved back onto its own side seam. A
                proportional fit cannot widen the design to the panel, so side-seam artwork would
                otherwise float in the middle. Which seam a piece belongs to is read from the
                mockup. The artwork is only moved sideways, never stretched or resized.
                <span className="mt-1.5 block text-faint">
                  Mark it by layer name. If that name is already taken by another feature, for
                  example an <Name>unit 1</Name> used by armhole matching, write{" "}
                  <Name>side</Name> in the object&apos;s Note instead (Illustrator&apos;s
                  Attributes panel). The name is checked first, the note second.
                </span>
              </RadioCard>
            </div>
          </div>

          <Toggle
            name="match_sleeve_to_side"
            title="Armhole side sleeve matching"
            checked={armholeMatchEnabled}
            onChange={(e) => setArmholeMatchEnabled(e.target.checked)}
            requires={
              <>
                In the mockup, group the design(s) to match as <Name>armhole match</Name> and
                name each piece inside it <Name>unit 1</Name>, <Name>unit 2</Name>, etc. The{" "}
                <strong>Back</strong> view and <strong>each sleeve</strong> view need this group;
                pieces are paired by name (unit 1 ↔ unit 1). Where one side is a separate shape
                (typically on a sleeve), name the two pieces <Name>unit left 1</Name> /{" "}
                <Name>unit right 1</Name>: both still pair with the body&apos;s{" "}
                <Name>unit 1</Name> and are placed on their own side. Only the Back panel&apos;s
                right side is measured, and it is mirrored to the left automatically.
              </>
            }
            nested={
              armholeMatchEnabled ? (
                <div className="animate-fade-up border-t border-line/70 bg-surface-2/60 px-4 py-3">
                  <p className="mb-2.5 text-2xs font-bold uppercase tracking-[0.16em] text-faint">
                    How should a design be corrected onto its target?
                  </p>
                  <input type="hidden" name="sleeve_match_mode" value={sleeveMatchMode} />
                  <p className="mb-2.5 text-xs leading-relaxed text-muted">
                    Tick one or more. Leave all unticked for <strong>Auto</strong> (the machine
                    decides: a &quot;unit left/right&quot; piece slides sideways, a centered
                    &quot;unit 1&quot; slides up/down, and either is resized only when sliding
                    cannot close the gap).
                  </p>
                  <div className="space-y-2.5">
                    <CheckCard checked={smSlideX} onChange={setSmSlideX} title="Left/right move">
                      Pieces are slid sideways (either direction), starting from the seam corner.
                    </CheckCard>
                    <CheckCard checked={smSlideY} onChange={setSmSlideY} title="Up/down move">
                      Pieces are slid up or down.
                    </CheckCard>
                    <CheckCard checked={smResize} onChange={setSmResize} title="Resize">
                      The piece is scaled proportionally, smaller or larger. When a move is also
                      ticked, the move is tried first and the resize only runs if the move alone
                      cannot reach the target.
                    </CheckCard>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">
                    Anything the ticked methods cannot fix is left untouched and reported at the
                    end, never &quot;fixed&quot; a different way.
                  </p>
                </div>
              ) : null
            }
          >
            Align side-panel designs across the armhole seam so the body and sleeve meet exactly
            when sewn. Parts that can&apos;t be matched are rendered normally and reported at the
            end.
          </Toggle>

          <Toggle
            name="front_back_side_match"
            title="Front/Back side-seam match"
            requires={
              <>
                Name the shared design <Name>Front side match</Name> +{" "}
                <Name>Back side match</Name> for one seam only (Front&apos;s right edge to
                Back&apos;s left edge), or use <Name>Front Left side match</Name> /{" "}
                <Name>Front Right side match</Name> with matching{" "}
                <Name>Back Right side match</Name> / <Name>Back Left side match</Name> to match
                both side seams independently. Missing all of these name pairs pauses the job
                before it starts.
              </>
            }
          >
            Joins a design that crosses the torso side seam so it lines up across Front and Back
            (14mm simulated sewing overlap).
          </Toggle>

          <Toggle
            name="front_back_stripes_match"
            title="Front/Back stripes match (any garment)"
            requires={
              <>
                A shape whose name starts with <Name>Match_</Name>, present on{" "}
                <strong>both</strong> Front and Back. The Front is measured, the Back is
                adjusted. If the name is missing the job still runs and Back is left alone.
              </>
            }
          >
            The same matching as the option nested under Full Button Jersey, but for any
            garment &mdash; normal jersey, hoodie or full button. Aligns the Back stripes
            design to the position of the Front&apos;s stripes. Leave this off if you are
            already using the Full Button Jersey version.
          </Toggle>

          <Toggle
            name="preserve_sleeve_rib_distance"
            title="Match sleeve bottom line to test print"
          >
            Keeps the rib/cuff line&apos;s distance from the sleeve bottom, and its height, the
            same as the test print (mockup) instead of a fixed size. Leave unchecked to let it
            scale normally with the rest of the design.
          </Toggle>
        </Section>

        <div className="h-px bg-line" />

        {/* -------------------------------------- 5 · personalization */}
        <Section
          step="05"
          title="Personalization & tags"
          hint="Per-row text and artwork coming from the Excel sheet, plus the size tag."
          icon={<Icon.Type className="h-4 w-4" />}
        >
          <Toggle
            name="local_tag_enabled"
            title="LOCAL TAG"
            checked={localTagEnabled}
            onChange={(e) => setLocalTagEnabled(e.target.checked)}
            requires={
              <>
                A mockup group named exactly <Name>LOCAL TAG</Name> with a text frame named{" "}
                <Name>SIZE</Name> inside it. Applies to every job type. Missing either name
                pauses the job before it starts.
              </>
            }
            nested={
              localTagEnabled ? (
                <Nested>
                  <div>
                    <p className="text-xs font-semibold text-ink">Adult</p>
                    <p className="mb-2 text-2xs text-faint">XS, S, M, L, XL, 2XL, W-XS…W-2XL</p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <RadioCard name="local_tag_adult_in" value="3" defaultChecked title="3 in (default)">
                        Standard adult tag.
                      </RadioCard>
                      <RadioCard name="local_tag_adult_in" value="2.5" title="2.5 in">
                        Smaller adult tag.
                      </RadioCard>
                    </div>
                  </div>
                  <div className="pt-1">
                    <p className="text-xs font-semibold text-ink">Youth</p>
                    <p className="mb-2 text-2xs text-faint">YXS…YXL, W-YXXS…W-YXL, 1T-10T, 1M-12M</p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <RadioCard name="local_tag_youth_in" value="2.5" defaultChecked title="2.5 in (default)">
                        Standard youth tag.
                      </RadioCard>
                      <RadioCard name="local_tag_youth_in" value="2.2" title="2.2 in">
                        Smaller youth tag.
                      </RadioCard>
                    </div>
                  </div>
                </Nested>
              ) : null
            }
          >
            Personalizes the size-tag letter and pins its bordered box to a fixed width. Pick the
            width below once ticked: <strong>3in or 2.5in for adult sizes</strong> and{" "}
            <strong>2.5in or 2.2in for youth sizes</strong> (defaults 3in and 2.5in).
          </Toggle>

          <Toggle
            name="mockup_neck_color"
            title="Get mockup neck Text color"
            requires={
              <>
                A group named <Name>Neck</Name> in the mockup, with the same wording as the
                pattern&apos;s neck piece. Matching is word by word on the text itself.
              </>
            }
          >
            Colors the Neck, Collar and Rib text with the color the mockup&apos;s own neck uses
            &mdash; fill and stroke, taken from the appearance so text with no plain color still
            reads correctly. A word with no match in the mockup is left exactly as the pattern drew
            it. This is the opposite of <Name>Neck contrast text</Name>: use one or the other.
          </Toggle>

          <Toggle
            name="team_name_scale"
            title="Team name keeps its width"
            requires={
              <>
                The artwork marked <Name>team name</Name> in the mockup &mdash; either as the
                layer/group name or in its Attributes <Name>Note</Name>. Spelling is free:{" "}
                <Name>Team name</Name>, <Name>teamname</Name> and <Name>TEAM_NAME</Name> all count,
                and it may be numbered (<Name>team name 2</Name>) if a panel carries more than one.
              </>
            }
          >
            The design is fitted to each panel by HEIGHT, and patterns grade wider faster than they
            grade taller &mdash; so the team name keeps the same height but covers less and less of
            the panel as sizes go up (measured on one real pattern: 65% of a Small front, 49% of a
            6XL). This puts it back on the width percentage it had in the mockup, on every size. It
            resizes proportionally, keeps its top edge where it was, and centers on the panel.
            Anything else in the design is untouched.
          </Toggle>

          <Toggle
            title="Logo personalization"
            badge="needs a logo library"
            checked={logoEnabled}
            onChange={(e) => setLogoEnabled(e.target.checked)}
            requires={
              <>
                Each logo must be its own named group/layer in the library file below, and the
                name must match the Excel value exactly (case and spacing don&apos;t matter).
              </>
            }
            nested={
              logoEnabled ? (
                <div className="animate-fade-up border-t border-line/70 bg-surface-2/60 px-4 py-3">
                  <FileDrop
                    name="logo_library_ai"
                    label="Logo Library"
                    hint=".ai, one file holding every named logo"
                    accept=".ai"
                    required
                    icon={<Icon.Layers className="h-4 w-4" />}
                    entry={picked["logo_library_ai"]}
                    onPick={onPick}
                  />
                </div>
              ) : null
            }
          >
            Check this if the Excel sheet has a Logo column (Front/Back/Neck/Sleeve Logo) with
            values.
          </Toggle>
        </Section>

        <div className="h-px bg-line" />

        {/* -------------------------------------------------- 6 · output */}
        <Section
          step="06"
          title="Output"
          hint="What this job writes out. The Illustrator file is always produced; the preview renders are optional."
          icon={<Icon.Layers className="h-4 w-4" />}
        >
          <div className="rounded-xl border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Preview renders</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Rendering the JPEGs is by far the slowest part of a job &mdash; on a heavy mockup it
              can be most of the total time &mdash; so it is off by default. Turn it on when you
              want previews to check before print.
            </p>
            <div className="mt-3 space-y-2.5">
              <RadioCard
                name="export_mode"
                value="ai_only"
                defaultChecked
                title={
                  <>
                    AI file only <span className="font-normal text-faint">(default)</span>
                  </>
                }
              >
                No JPEGs at all. The order Illustrator file is still saved exactly the same way,
                with every piece on its own artboard &mdash; you can export previews from it by
                hand later if you need them. The ZIP comes out far smaller and the job finishes
                much sooner.
              </RadioCard>
              <RadioCard name="export_mode" value="ai_jpg" title="AI file + JPEG previews">
                Every piece is also rendered to a 300 dpi JPEG under its size folder, alongside
                the Illustrator file. This is what jobs did by default until now.
              </RadioCard>
            </div>
          </div>
        </Section>

        {/* ------------------------------------------------- submit bar */}
        <div className="space-y-3 border-t border-line bg-surface-2 px-5 py-5 sm:px-7">
          {error && (
            <Alert tone={error.tone ?? "danger"} title={error.title ?? "Upload failed"}>
              <p>{error.message}</p>
              {error.hint && <p className="text-xs opacity-80">{error.hint}</p>}
            </Alert>
          )}

          <button
            type="submit"
            disabled={loading || jobRunning}
            aria-busy={loading}
            className={cn(
              "relative w-full overflow-hidden rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all",
              loading
                ? "animate-sheen cursor-not-allowed bg-faint"
                : jobRunning
                  ? "cursor-not-allowed bg-faint"
                  : "bg-gradient-to-r from-brand to-accent shadow-[0_10px_30px_-12px_var(--brand)] hover:brightness-110 active:scale-[0.995]"
            )}
          >
            <span className="relative z-10 flex items-center justify-center gap-2.5">
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  {step === "send"
                    ? "Sending files to the agent…"
                    : "Reading the order sheet & building the plan…"}
                </>
              ) : jobRunning ? (
                <>
                  <Icon.Clock className="h-4 w-4" />
                  A job is already rendering…
                </>
              ) : (
                <>
                  <Icon.Arrow className="h-4 w-4" />
                  Start production
                </>
              )}
            </span>
          </button>

          {jobRunning && (
            <p className="mt-2 text-center text-xs text-muted">
              Illustrator can only build one order at a time. The progress panel below shows the
              running job.
            </p>
          )}

          <p className="text-center text-xs text-faint">
            Illustrator is opened and driven by the job, so keep it closed before you start.
          </p>
        </div>
      </Panel>
    </form>
  );
}
