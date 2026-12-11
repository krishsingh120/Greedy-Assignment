import { neon } from "@neondatabase/serverless";

let schemaPromise: Promise<void> | null = null;

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL environment variable is not configured.");
  }
  return neon(url);
}

async function ensureSchema() {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS bookings (
          id SERIAL PRIMARY KEY,
          reference_code TEXT NOT NULL UNIQUE,
          package_id TEXT NOT NULL,
          package_title TEXT NOT NULL,
          destination TEXT NOT NULL,
          tier_id TEXT NOT NULL,
          tier_name TEXT NOT NULL,
          price_display TEXT NOT NULL,
          currency TEXT NOT NULL,
          unit_price INTEGER NOT NULL,
          guests INTEGER NOT NULL,
          total_price INTEGER NOT NULL,
          jump_date DATE NOT NULL,
          customer_name TEXT NOT NULL,
          customer_contact TEXT NOT NULL,
          notes TEXT,
          status TEXT NOT NULL DEFAULT 'confirmed',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS callback_requests (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          phone_or_whatsapp TEXT NOT NULL,
          question TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

export interface CreateBookingRecord {
  packageId: string;
  packageTitle: string;
  destination: string;
  tierId: string;
  tierName: string;
  priceDisplay: string;
  currency: string;
  unitPrice: number;
  guests: number;
  totalPrice: number;
  jumpDate: string;
  customerName: string;
  customerContact: string;
  notes?: string;
}

export interface SavedBooking extends CreateBookingRecord {
  id: number;
  referenceCode: string;
  status: string;
  createdAt: string;
}

function makeRefCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `GA-${suffix}`;
}

export async function saveBooking(data: CreateBookingRecord): Promise<SavedBooking> {
  await ensureSchema();
  const sql = getSql();
  const referenceCode = makeRefCode();

  const rows = await sql`
    INSERT INTO bookings (
      reference_code,
      package_id,
      package_title,
      destination,
      tier_id,
      tier_name,
      price_display,
      currency,
      unit_price,
      guests,
      total_price,
      jump_date,
      customer_name,
      customer_contact,
      notes,
      status
    ) VALUES (
      ${referenceCode},
      ${data.packageId},
      ${data.packageTitle},
      ${data.destination},
      ${data.tierId},
      ${data.tierName},
      ${data.priceDisplay},
      ${data.currency},
      ${data.unitPrice},
      ${data.guests},
      ${data.totalPrice},
      ${data.jumpDate},
      ${data.customerName},
      ${data.customerContact},
      ${data.notes ?? null},
      'confirmed'
    )
    RETURNING
      id,
      reference_code,
      package_id,
      package_title,
      destination,
      tier_id,
      tier_name,
      price_display,
      currency,
      unit_price,
      guests,
      total_price,
      jump_date::text AS jump_date,
      customer_name,
      customer_contact,
      notes,
      status,
      created_at::text AS created_at
  `;

  const row = rows[0];
  return {
    id: Number(row.id),
    referenceCode: String(row.reference_code),
    packageId: String(row.package_id),
    packageTitle: String(row.package_title),
    destination: String(row.destination),
    tierId: String(row.tier_id),
    tierName: String(row.tier_name),
    priceDisplay: String(row.price_display),
    currency: String(row.currency),
    unitPrice: Number(row.unit_price),
    guests: Number(row.guests),
    totalPrice: Number(row.total_price),
    jumpDate: String(row.jump_date),
    customerName: String(row.customer_name),
    customerContact: String(row.customer_contact),
    notes: row.notes ? String(row.notes) : undefined,
    status: String(row.status),
    createdAt: String(row.created_at),
  };
}

export async function saveCallback(data: {
  name: string;
  phoneOrWhatsapp: string;
  question?: string;
}) {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO callback_requests (name, phone_or_whatsapp, question)
    VALUES (${data.name}, ${data.phoneOrWhatsapp}, ${data.question ?? null})
    RETURNING id, name, phone_or_whatsapp, created_at::text AS created_at
  `;
  return rows[0];
}
