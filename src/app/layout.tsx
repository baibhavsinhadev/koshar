import type { Metadata } from "next";

import { editorialFont, interfaceFont, technicalFont } from "@/config/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "KOSHĀR - The Art of Indian Textiles",
    template: "%s | KOSHĀR",
  },

  description:
    "An exploration of Indian textile heritage, craftmanship and contemporary form.",

  applicationName: "KOSHĀR",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={[
        editorialFont.variable,
        interfaceFont.variable,
        technicalFont.variable,
      ].join(" ")}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
