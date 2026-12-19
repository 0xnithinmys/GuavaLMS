// Demo-only helper: keeps the most recently issued sign-in code per email so it
// can be shown on screen instead of being emailed. Enabled only when the
// DEMO_LOGIN environment variable is set to "true". Never enable this on a
// deployment that holds real user data: anyone could read another user's code
// and sign in as them.

type Entry = { otp: string; at: number };

const store = new Map<string, Entry>();
const TTL_MS = 10 * 60 * 1000;

export function isDemoLoginEnabled(): boolean {
    return process.env.DEMO_LOGIN === "true";
}

export function rememberOtp(email: string, otp: string): void {
    store.set(email.trim().toLowerCase(), { otp, at: Date.now() });
}

export function readOtp(email: string): string | null {
    const entry = store.get(email.trim().toLowerCase());
    if (!entry) return null;
    if (Date.now() - entry.at > TTL_MS) {
        store.delete(email.trim().toLowerCase());
        return null;
    }
    return entry.otp;
}
