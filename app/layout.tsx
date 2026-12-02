import type { Metadata, Viewport } from "next";
import { Cinzel, Fauna_One } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const faunaOne = Fauna_One({
  weight: "400",
  variable: "--font-fauna-one",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portofolio | Hazel Dide Febrano",
  description:
    "Portofolio Hazel Dide Febrano — Software & Mechatronics Engineer. Desain dwitema Sparkle & Sparxie.",
  icons: {
    icon: "/favicon-sparkle.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e0914",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${cinzel.variable} ${faunaOne.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("hazel-profile-theme")==="sparxie"?"sparxie":"sparkle";document.documentElement.setAttribute("data-initial-theme",t);var href=t==="sparxie"?"/favicon-sparxie.png":"/favicon-sparkle.png";var links=document.querySelectorAll('link[rel*="icon"]');if(links.length){links.forEach(function(l){l.href=href;});}else{var l=document.createElement("link");l.rel="icon";l.type="image/png";l.href=href;document.head.appendChild(l);}}catch(e){}`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased bg-[#1e0914] text-[#fff0e7] selection:bg-rose-500/30 selection:text-rose-200"
      >
        {children}
      </body>
    </html>
  );
}
