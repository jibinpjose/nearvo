import { NextRequest, NextResponse } from "next/server";

/**
 * Pluggable Mobile OTP API route.
 * Configure via environment variables:
 *   OTP_PROVIDER = "mock" | "msg91" | "firebase"
 *
 * In development / mock mode, OTP "123456" is accepted.
 * Replace the provider branches below when MSG91 or Firebase credentials are ready.
 */
const DEV_MOCK_OTP = "123456";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action: "send" | "verify";
      phone?: string;
      otp?: string;
    };

    const provider = (process.env.OTP_PROVIDER || "mock").toLowerCase();
    const digits = (body.phone || "").replace(/\D/g, "").slice(-10);

    if (digits.length !== 10) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (body.action === "send") {
      if (provider === "msg91") {
        const authKey = process.env.MSG91_AUTH_KEY;
        const templateId = process.env.MSG91_TEMPLATE_ID;
        if (!authKey || !templateId) {
          return NextResponse.json(
            { ok: false, error: "MSG91 credentials are not configured on the server." },
            { status: 500 }
          );
        }
        // MSG91 Send OTP v5 hook:
        // await fetch(`https://control.msg91.com/api/v5/otp?template_id=${templateId}&mobile=91${digits}`, {
        //   method: "POST",
        //   headers: { authkey: authKey, "Content-Type": "application/json" },
        // });
        return NextResponse.json({ ok: true, provider: "msg91", message: "OTP sent via MSG91." });
      }

      if (provider === "firebase") {
        return NextResponse.json({
          ok: true,
          provider: "firebase",
          message: "Use Firebase client PhoneAuthProvider with reCAPTCHA to send SMS.",
        });
      }

      // Mock mode (development only)
      if (process.env.NODE_ENV === "production" && process.env.ALLOW_MOCK_OTP !== "true") {
        return NextResponse.json(
          { ok: false, error: "Live SMS OTP provider not configured yet." },
          { status: 503 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "mock",
        mockHint: DEV_MOCK_OTP,
        message: "Mock OTP ready (development only).",
      });
    }

    if (body.action === "verify") {
      const otp = (body.otp || "").trim();
      if (!/^\d{6}$/.test(otp)) {
        return NextResponse.json(
          { ok: false, error: "Please enter the 6-digit OTP." },
          { status: 400 }
        );
      }

      if (provider === "msg91") {
        return NextResponse.json(
          { ok: false, error: "Connect MSG91 verify endpoint before enabling live OTP." },
          { status: 501 }
        );
      }

      if (provider === "mock") {
        if (process.env.NODE_ENV === "production" && process.env.ALLOW_MOCK_OTP !== "true") {
          return NextResponse.json(
            { ok: false, error: "Mock OTP is disabled in production." },
            { status: 403 }
          );
        }
        if (otp !== DEV_MOCK_OTP) {
          return NextResponse.json(
            { ok: false, error: "Incorrect OTP. Use 123456 in development mode." },
            { status: 401 }
          );
        }
        return NextResponse.json({
          ok: true,
          provider: "mock",
          phone: `+91 ${digits}`,
          sellerId: `seller-${digits}`,
        });
      }
    }

    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to process OTP request." }, { status: 400 });
  }
}
