import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY = "https://connector-gateway.lovable.dev/microsoft_excel";
const WORKBOOK_NAME = "VelocityPosters-Data.xlsx";

function headers() {
  const lovable = process.env.LOVABLE_API_KEY;
  const xlsx = process.env.MICROSOFT_EXCEL_API_KEY;
  if (!lovable || !xlsx) throw new Error("Excel connector not configured (missing API keys).");
  return {
    Authorization: `Bearer ${lovable}`,
    "X-Connection-Api-Key": xlsx,
    "Content-Type": "application/json",
  };
}

async function gw(path: string, init?: RequestInit) {
  const res = await fetch(`${GATEWAY}${path}`, { ...init, headers: { ...headers(), ...(init?.headers ?? {}) } });
  const text = await res.text();
  if (!res.ok) throw new Error(`Excel ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}

// Resolve drive item ID for the workbook (looks up by path in OneDrive root).
async function getWorkbookItemId(): Promise<string> {
  try {
    const item = await gw(`/me/drive/root:/${encodeURIComponent(WORKBOOK_NAME)}`);
    return item.id;
  } catch (e) {
    throw new Error(
      `Workbook "${WORKBOOK_NAME}" not found in your OneDrive root. ` +
        `Create an empty Excel file with that exact name and add 3 sheets: Orders, Stock, Purchases. ` +
        `Original error: ${e instanceof Error ? e.message : String(e)}`,
    );
  }
}

// Append a single row to the bottom of a worksheet.
async function appendRow(sheet: string, values: (string | number)[]) {
  const itemId = await getWorkbookItemId();
  const used = await gw(`/me/drive/items/${itemId}/workbook/worksheets/${encodeURIComponent(sheet)}/usedRange?$select=address,rowCount`);
  const rowCount: number = used?.rowCount ?? 0;
  const nextRow = rowCount + 1;
  const endCol = String.fromCharCode(64 + values.length); // 1->A, 2->B...
  const address = `A${nextRow}:${endCol}${nextRow}`;
  await gw(
    `/me/drive/items/${itemId}/workbook/worksheets/${encodeURIComponent(sheet)}/range(address='${address}')`,
    { method: "PATCH", body: JSON.stringify({ values: [values] }) },
  );
  return { sheet, address, row: nextRow };
}

const orderSchema = z.object({
  orderId: z.string().min(1).max(64),
  userEmail: z.string().email().max(255),
  productId: z.string().min(1).max(64),
  productTitle: z.string().min(1).max(200),
  size: z.string().min(1).max(32),
  price: z.number().min(0).max(1_000_000),
  pointsEarned: z.number().min(0).max(100_000),
});

export const syncOrderToExcel = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    const ts = new Date().toISOString();
    const result = await appendRow("Orders", [
      ts,
      data.orderId,
      data.userEmail,
      data.productId,
      data.productTitle,
      data.size,
      data.price,
      "BDT",
      data.pointsEarned,
      "cart",
    ]);
    return { ok: true, ...result };
  });

const stockSchema = z.object({
  productId: z.string().min(1).max(64),
  productTitle: z.string().min(1).max(200),
  delta: z.number().int().min(-10000).max(10000),
  note: z.string().max(500).optional(),
});

export const syncStockToExcel = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => stockSchema.parse(input))
  .handler(async ({ data }) => {
    const ts = new Date().toISOString();
    return appendRow("Stock", [ts, data.productId, data.productTitle, data.delta, data.note ?? ""]);
  });

const purchaseSchema = z.object({
  supplier: z.string().min(1).max(200),
  item: z.string().min(1).max(200),
  qty: z.number().min(0).max(100000),
  cost: z.number().min(0).max(10_000_000),
  note: z.string().max(500).optional(),
});

export const syncPurchaseToExcel = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => purchaseSchema.parse(input))
  .handler(async ({ data }) => {
    const ts = new Date().toISOString();
    return appendRow("Purchases", [ts, data.supplier, data.item, data.qty, data.cost, data.note ?? ""]);
  });
