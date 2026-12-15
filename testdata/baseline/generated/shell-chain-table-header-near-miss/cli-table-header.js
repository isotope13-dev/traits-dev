// CLI output renderer: prints a fixed-width table of invoice rows.
export function renderInvoices(entries, compact) {
  const header = compact ? "id | date | amount | status | link" : "date | description | amount | status | link";
  const lines = entries.length === 0 ? ["No invoices found."] : [header, ...entries.map((row) => row.join(" | "))];
  return lines.join("\n");
}
