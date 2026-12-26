# Nearvo (`nearvo.in`) — Official Web Application


**Tagline:** Everything Nearby. All in One Place.

This is a production-ready **Next.js (App Router) + Tailwind CSS + Supabase** codebase styled strictly with your official Nearvo Brand Guidelines & Color Palette.

## Brand Identity Included
- **Primary Colors:** Deep Navy `#040D33`, Amber Gold `#FFB100`, Sunset Orange `#FF6B00`, Vibrant Magenta `#FF007A`, Electric Purple `#8200D4`, Lime Green `#77C500`, Bright Blue `#0077FF`
- **Brand Gradient:** `135deg` Linear (`#FFB100 → #FF6B00 → #FF007A → #8200D4`)
- **Typography:** Plus Jakarta Sans (with Poppins & Inter fallbacks)
- **Animated Pin Logo:** Built as a crisp SVG component (`src/components/NearvoLogo.tsx`) with drop-and-bounce landing and pulsing burst rays.

## How to Run Locally
1. Extract this zip file and open the folder in your terminal / IDE.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` for the user website and `http://localhost:3000/admin` for the Admin Portal.

## How to Deploy for Free (with `nearvo.in`)
1. Push this folder to a **GitHub** repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New Project** → select your `nearvo` repo.
3. Click **Deploy**.
4. Under **Settings → Domains**, add `nearvo.in` and update the DNS records (`A` and `CNAME`) at your domain registrar.

## Connecting Your Live Supabase Database (Kerala Latency)
1. Create a free project at [supabase.com](https://supabase.com) and choose the **Mumbai (`ap-south-1`)** region.
2. Open the **SQL Editor** in Supabase and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and paste your Supabase URL and Anon Key (also add them under Vercel Environment Variables).
