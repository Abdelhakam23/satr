import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "سطر — البرمجة والذكاء الاصطناعي | الصف الثاني بكالوريا",
  description:
    "شرح بالعامية المصرية لمنهج البرمجة والذكاء الاصطناعي للصف الثاني بكالوريا، بترتيب كتاب الوزارة وأسئلته.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "سطر — البرمجة والذكاء الاصطناعي",
    description: "شرح بالعامية المصرية لمنهج البرمجة والذكاء الاصطناعي، بترتيب كتاب الوزارة وأسئلته.",
    images: ["/og.png"],
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}',
          }}
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
