/**
 * Supplier adapter boundary.
 * This deliberately does not guess endpoint paths, request fields, authentication,
 * or response formats. Implement it only after the official supplier docs arrive.
 */
export type FulfilmentInput = {
  orderReference: string;
  supplierProductCode: string;
  recipient?: string;
  productType: string;
  network?: string;
};

export async function fulfilOrder(_input: FulfilmentInput): Promise<never> {
  if (!process.env.SUPPLIER_API_BASE_URL || !process.env.SUPPLIER_API_KEY) {
    throw new Error("Supplier API is not configured");
  }
  throw new Error("Supplier adapter awaiting official API documentation. Order was not sent.");
}
