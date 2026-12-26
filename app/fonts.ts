import localFont from "next/font/local";

// Bundled (OFL, see app/fonts/OFL.txt) so builds don't depend on Google Fonts.
export const jakarta = localFont({
  src: [
    { path: "./fonts/plus_jakarta_sans_regular.ttf", weight: "400" },
    { path: "./fonts/plus_jakarta_sans_medium.ttf", weight: "500" },
    { path: "./fonts/plus_jakarta_sans_semibold.ttf", weight: "600" },
    { path: "./fonts/plus_jakarta_sans_bold.ttf", weight: "700" },
    { path: "./fonts/plus_jakarta_sans_extrabold.ttf", weight: "800" },
  ],
  variable: "--font-sans",
  display: "swap",
});
