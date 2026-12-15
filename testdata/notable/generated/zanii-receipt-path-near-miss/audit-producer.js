// Audit receipt reader: fetches one signed receipt by its event ID from the
// internal audit service. The receipts path is parameterized per record.
export class AuditReceiptClient {
    constructor(request) {
        this.request = request;
    }
    async fetchReceipt(eventId) {
        const response = await this.request(`/v1/receipts/${encodeURIComponent(eventId)}`);
        return parseSignedAuditEntry(await response.json());
    }
}
function parseSignedAuditEntry(entry) {
    return entry;
}
