import { NextRequest, NextResponse } from "next/server";
import { isDemoLoginEnabled, readOtp } from "@/lib/demo-otp-store";

// Returns the latest demo sign-in code for an email. Only responds when
// DEMO_LOGIN=true; otherwise behaves as if the route does not exist.
export async function GET(req: NextRequest) {
    if (!isDemoLoginEnabled()) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const email = req.nextUrl.searchParams.get("email");
    if (!email) {
        return NextResponse.json({ error: "email required" }, { status: 400 });
    }
    const otp = readOtp(email);
    if (!otp) {
        return NextResponse.json({ otp: null }, { status: 200 });
    }
    return NextResponse.json({ otp }, { status: 200 });
}
