import { NextResponse } from "next/server";

// In-memory store for demo purposes only.
// In production this would write to a database (e.g. Postgres, Supabase, Airtable)
// or forward to a CRM (HubSpot, Salesforce) via their API.
const leads = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, teamSize, message } = body ?? {};

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: "Name, email, and company are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
    }

    const lead = {
      id: leads.length + 1,
      name,
      email,
      company,
      teamSize: teamSize || "unspecified",
      message: message || "",
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    // eslint-disable-next-line no-console
    console.log("New enterprise lead captured:", lead);

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function GET() {
  // Handy for local testing: GET /api/lead returns everything captured this session.
  return NextResponse.json({ count: leads.length, leads });
}
