import { LayoutWithHeader } from "@/components/layout/layout-with-header"
import { ThemeProvider } from "@/components/theme-provider"
import "@/styles/globals.css"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://kaldlabs.github.io"),
  title: "Do Ly Anh Kiet (Kiet Do) — AI Engineer Portfolio",
  description:
    "AI Engineer specializing in LLM agents, grounded RAG, degraded-document OCR, and multilingual NLP. First author in IEEE Access (SJR Q1, 2026).",
  keywords: [
    "Do Ly Anh Kiet",
    "Kiet Do",
    "AI Engineer",
    "LLM Agents",
    "RAG",
    "OCR",
    "VietJobBERT",
    "IEEE Access",
    "Machine Learning",
  ],
  openGraph: {
    title: "Do Ly Anh Kiet — AI Engineer",
    description:
      "Intelligence, Engineered. Ofivi LLM Agent & RAG, VLM OCR pipelines, IEEE Access Q1 research, and applied deep learning.",
    url: "https://kaldlabs.github.io/kietdo-portfolio/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Do Ly Anh Kiet — AI Engineer",
    description:
      "Intelligence, Engineered. LLM agents, grounded RAG, degraded-document OCR, and IEEE Access Q1 NLP research.",
  },
}

const isVercelDeploy = Boolean(process.env.VERCEL)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} antialiased w-full overflow-x-clip`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <LayoutWithHeader>{children}</LayoutWithHeader>
        </ThemeProvider>
        {isVercelDeploy ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  )
}
