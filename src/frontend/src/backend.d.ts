import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type InquiryId = bigint;
export interface Inquiry {
    name: string;
    email: string;
    company: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    getInquiry(id: InquiryId): Promise<Inquiry>;
    submitInquiry(inquiry: Inquiry): Promise<InquiryId>;
}
