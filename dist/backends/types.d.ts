export interface Contact {
    id: string;
    type: "person" | "company";
    name: string;
    firstName?: string;
    email?: string;
    role: "customer" | "vendor" | "both";
    backend: string;
    raw: Record<string, unknown>;
}
export interface ContactInput {
    type: "person" | "company";
    name: string;
    firstName?: string;
    email?: string;
    role?: "customer" | "vendor" | "both";
}
export interface ContactFilter {
    name?: string;
    email?: string;
    role?: "customer" | "vendor";
    limit?: number;
}
export interface LineItem {
    name: string;
    quantity: number;
    unitPrice: number;
    taxRate: number;
}
export interface Invoice {
    id: string;
    number: string;
    contactId: string;
    date: string;
    dueDate: string;
    status: "draft" | "open" | "paid" | "overdue";
    totalNet: number;
    totalGross: number;
    currency: string;
    lineItems: LineItem[];
    backend: string;
    raw: Record<string, unknown>;
}
export interface InvoiceInput {
    contactId: string;
    date: string;
    lineItems: LineItem[];
    title?: string;
    introduction?: string;
    remark?: string;
    currency?: string;
    finalize?: boolean;
}
export interface InvoiceFilter {
    status?: "draft" | "open" | "paid" | "overdue";
    contactId?: string;
    limit?: number;
}
export interface Voucher {
    id: string;
    type: string;
    date: string;
    totalGross: number;
    taxRate: number;
    backend: string;
    raw: Record<string, unknown>;
}
export interface VoucherInput {
    type: "purchaseinvoice" | "purchasecreditnote" | "any";
    date: string;
    totalGross: number;
    taxRate: number;
    contactId?: string;
    remark?: string;
}
export interface VoucherFilter {
    type?: "purchaseinvoice" | "purchasecreditnote" | "any";
    limit?: number;
}
export interface Quotation {
    id: string;
    contactId: string;
    date: string;
    expirationDate?: string;
    totalNet: number;
    totalGross: number;
    lineItems: LineItem[];
    backend: string;
    raw: Record<string, unknown>;
}
export interface QuotationInput {
    contactId: string;
    date: string;
    lineItems: LineItem[];
    expirationDate?: string;
    title?: string;
    introduction?: string;
    remark?: string;
    finalize?: boolean;
}
export interface IAccountingBackend {
    name: string;
    createContact(input: ContactInput): Promise<Contact>;
    getContact(id: string): Promise<Contact>;
    listContacts(filter?: ContactFilter): Promise<Contact[]>;
    updateContact(id: string, input: Partial<ContactInput>): Promise<Contact>;
    createInvoice(input: InvoiceInput): Promise<Invoice>;
    getInvoice(id: string): Promise<Invoice>;
    listInvoices(filter?: InvoiceFilter): Promise<Invoice[]>;
    getInvoicePdf(id: string): Promise<{
        data: Buffer;
        filename: string;
    }>;
    updateInvoice(id: string, input: Partial<InvoiceInput>): Promise<Invoice>;
    createVoucher(input: VoucherInput): Promise<Voucher>;
    getVoucher(id: string): Promise<Voucher>;
    listVouchers(filter?: VoucherFilter): Promise<Voucher[]>;
    createQuotation(input: QuotationInput): Promise<Quotation>;
    getQuotation(id: string): Promise<Quotation>;
}
