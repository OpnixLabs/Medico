import { Geist_Mono, Mona_Sans, Syne } from "next/font/google";
import "./globals.css";
// import {
//   FontChanger,
//   FontInitializer,
// } from "@/components/ashutoshdm1/font-changer";
import { ThemeToggleBtn } from "@/components/ashutoshdm1/theme-toggle-btn";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";
import { rootMetadata } from "@/metadata";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = rootMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        monaSans.variable,
        syne.variable,
        geistMono.variable,
        "font-sans",
      )}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* <FontInitializer /> */}
          <SmoothScroll />
          {children}
          <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2">
            {/* <FontChanger
              defaultFont="Mona Sans"
              defaultPreviewText="Trusted medicines from your licensed UP shop."
              variant="inline"
            /> */}
            <ThemeToggleBtn className="size-10 rounded-full! shadow-md" />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
