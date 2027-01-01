import { Bodoni_Moda, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";

export const editorialFont = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  variable: "--font-koshar-editorial",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const interfaceFont = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-koshar-interface",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
});

export const technicalFont = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-koshar-technical",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal"],
  preload: false,
});
