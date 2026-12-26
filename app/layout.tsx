import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "سطر — البرمجة والذكاء الاصطناعي | الصف الثاني بكالوريا",
  description:
    "شرح بالعامية المصرية لمنهج البرمجة والذكاء الاصطناعي للصف الثاني بكالوريا، بترتيب كتاب الوزارة وأسئلته.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
