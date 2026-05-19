import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "VisualDiff — Visual Regression Testing for Browser Automation",
  description: "Catch visual regressions instantly. Submit screenshots from your automation scripts and get alerted when UI changes break your baseline."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="508c6a6e-d78c-43e4-b133-294fba50dfb8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
