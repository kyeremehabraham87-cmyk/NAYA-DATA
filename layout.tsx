import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "NayaData | Data, Airtime & Education Vouchers",
  description: "Buy data bundles, airtime and examination result-checking vouchers in Ghana."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}