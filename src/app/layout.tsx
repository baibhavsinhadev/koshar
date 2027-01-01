import type { Metadata } from "next";

import { editorialFont, interfaceFont, technicalFont } from "@/config/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "KOSHAR - The Art of Indian Textiles",
    template: "%s | KOSHAR",
  },

  description:
    "An exploration of Indian textile heritage, craftmanship and contemporary form.",

  applicationName: "KOSHAR",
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
