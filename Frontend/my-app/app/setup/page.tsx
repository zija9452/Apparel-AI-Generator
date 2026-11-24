/** /setup — the agent installer, behind a password.
 *
 *  Moved off the home page so ordinary visitors never see it. Nothing links
 *  here (no nav, no footer, no "Get the agent" button): staff who need it are
 *  given the URL and the password.
 *
 *  The password is checked on the SERVER, inside a Server Action, against
 *  SETUP_PASSWORD (no NEXT_PUBLIC_ prefix, so it never reaches the browser).
 *  If SETUP_PASSWORD is unset the page stays locked for everyone - it fails
 *  shut. On success an httpOnly cookie holding a hash of the password (never
 *  the password itself) lives only 30 seconds, so every visit asks again; changing the password logs
 *  everyone out, because the old hash stops matching.
 *
 *  This hides the page; it is not strong security. A 4-digit password can be
 *  guessed, and the ZIP at /DesigningSoftware.zip is still public by choice.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "node:crypto";
import AppHeader from "@/components/AppHeader";
import { Icon, Panel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Agent setup",
  robots: { index: false, follow: false },
};

// Renamed from "setup_unlock" so 30-day cookies issued earlier stop counting.
const COOKIE = "setup_unlock_v2";

function tokenFor(password: string): string {
  return createHash("sha256").update(`setup:${password}`).digest("hex");
}

/** The cookie value a correct password produces, or null if no password is configured. */
function expectedToken(): string | null {
  const password = process.env.SETUP_PASSWORD?.trim();
  return password ? tokenFor(password) : null;
}

function sameToken(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

async function unlock(formData: FormData) {
  "use server";
  const expected = expectedToken();
  const given = tokenFor(String(formData.get("password") ?? "").trim());

  if (!expected || !sameToken(given, expected)) {
    redirect("/setup?error=1");
  }

  (await cookies()).set(COOKIE, expected, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/setup",
    // Just long enough to survive the redirect below. Any later visit, refresh
    // or reopened tab asks for the password again - by request.
    maxAge: 30,
  });
  redirect("/setup");
}

export default async function SetupPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const expected = expectedToken();
  const cookie = (await cookies()).get(COOKIE)?.value ?? "";
  const unlocked = expected !== null && sameToken(cookie, expected);

  return (
    <div className="min-h-screen">
      <AppHeader active="home" />
      {unlocked ? <AgentSetup /> : <PasswordForm error={(await searchParams).error === "1"} />}
    </div>
  );
}

function PasswordForm({ error }: { error: boolean }) {
  return (
    <section className="mx-auto max-w-md px-5 py-20">
      <Panel className="p-8">
        <h1 className="text-xl font-black tracking-tight text-ink">Enter password</h1>
        <p className="mt-2 text-sm text-muted">This page is for staff setting up a new PC.</p>
        <form action={unlock} className="mt-6 space-y-3">
          <input
            type="password"
            name="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
            required
            aria-label="Password"
            className="w-full rounded-xl border border-line-strong bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-brand"
          />
          {error && (
            <p className="flex items-center gap-2 text-xs font-semibold text-red-600">
              <Icon.Warn className="h-3.5 w-3.5" />
              Wrong password.
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-brand to-accent px-5 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
          >
            Unlock
          </button>
        </form>
      </Panel>
    </section>
  );
}

/* Moved verbatim from app/home/page.tsx. Illustrator is a Windows program - it
   cannot run on the server, so the rendering half installs on the designer's
   own PC. One install per machine, then it starts by itself. */
function AgentSetup() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <Panel className="overflow-hidden">
        <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-2xs font-bold uppercase tracking-wider text-faint">
              <Icon.Layers className="h-3.5 w-3.5" />
              One-time setup, per PC
            </span>
            <h1 className="mt-4 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Install the agent on the PC that has Illustrator
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              The website plans the order, but Illustrator itself runs on your machine — so a
              small agent does the building here. Your pattern and mockup never leave the PC, and
              finished orders land in <code className="font-mono text-xs">C:\Production</code>.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Install it once. After that it starts on its own every time you log in, with
              nothing to open and nothing to remember.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/DesigningSoftware.zip"
                download
                className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-brand to-accent px-5 py-3 text-sm font-bold text-white shadow-[0_14px_34px_-14px_var(--brand)] transition-all hover:brightness-110"
              >
                <Icon.Download className="h-4 w-4" />
                Download the agent
                <span className="font-mono text-xs font-medium opacity-80">298 KB</span>
              </a>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-brand/50 hover:text-brand-ink"
              >
                <Icon.Book className="h-4 w-4" />
                Read the handbook
              </Link>
            </div>

            <p className="mt-4 text-xs text-faint">
              Windows, with Adobe Illustrator. Chrome or Edge. Everything else the
              installer sets up on its own.
            </p>
          </div>

          <ol className="space-y-4 lg:col-span-2">
            {[
              {
                n: "1",
                t: "Unzip it",
                d: (
                  <>
                    Anywhere you like — <code className="font-mono text-xs">Downloads</code> is
                    fine.
                  </>
                ),
              },
              {
                n: "2",
                t: "Run the installer",
                d: (
                  <>
                    Right-click <code className="font-mono text-xs">install-agent.ps1</code> →{" "}
                    <strong>Run with PowerShell</strong>. No admin rights needed.
                  </>
                ),
              },
              {
                n: "3",
                t: "Paste the token",
                d: <>It prints a pairing token. Paste it into the orchestrator, once.</>,
              },
            ].map((s) => (
              <li key={s.n} className="flex gap-3 rounded-2xl border border-line bg-surface-2 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-brand to-accent text-xs font-black text-white">
                  {s.n}
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{s.t}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Panel>
    </section>
  );
}
