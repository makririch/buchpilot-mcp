import type { IAccountingBackend, Contact, ContactInput, ContactFilter, Invoice, InvoiceInput, InvoiceFilter, Voucher, VoucherInput, VoucherFilter, Quotation, QuotationInput } from "./types.js";
export declare class LexofficeBackend implements IAccountingBackend {
    name: string;
    private apiKey;
    constructor(apiKey: string);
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
