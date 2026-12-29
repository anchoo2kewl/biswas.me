import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import "../styles/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import profile from "@/lib/profile.json"

const instrumentSans = localFont({
  src: [
    { path: "./fonts/InstrumentSans-Regular.woff2", weight: "400" },
    { path: "./fonts/InstrumentSans-Bold.woff2", weight: "700" },
  ],
  variable: "--font-sans",
})
const plexSerif = localFont({ src: "./fonts/IBMPlexSerif-Regular.woff2", weight: "400", variable: "--font-serif" })
const title = "Anshuman Biswas | VP of Engineering at Elastio & CEO of AI Agent Lens"
const description = "Anshuman Biswas, VP of Engineering at Elastio and CEO of AI Agent Lens. I fine-tune AI models for cybersecurity and build software to protect data and AI agents."

export const revalidate = 300

export const metadata: Metadata = {
  metadataBase: new URL("https://biswas.me"),
  title,
  description,
  alternates: { canonical: "/" },
  robots: {
    index: true, follow: true, nocache: false,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
  },
  openGraph: {
    type: "website", url: "https://biswas.me", title, description, siteName: "biswas.me",
    images: [{ url: "/anshuman-biswas-autumn-portrait.jpg", width: 1536, height: 1024, alt: "Anshuman Biswas" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/anshuman-biswas-autumn-portrait.jpg"] },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/logo.svg", sizes: "64x64", type: "image/svg+xml" }] },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${instrumentSans.variable} ${plexSerif.variable} font-sans`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person",
          "@id": "https://biswas.me/#person", name: "Anshuman Biswas", url: "https://biswas.me",
          // Only the first one is on a page. Search engines and AI agents find the others here.
          image: [
            ["anshuman-biswas-autumn-portrait.jpg", "Anshuman Biswas on an autumn woodland path"],
            ["me_new.jpg", "Anshuman Biswas, earlier portrait"],
            ["profile-cutout.png", "Anshuman Biswas, earlier profile photo"],
            ["me.jpg", "Anshuman Biswas, illustrated portrait"],
          ].map(([file, caption]) => ({ "@type": "ImageObject", contentUrl: `https://biswas.me/${file}`, name: "Anshuman Biswas", caption })),
          description,
          jobTitle: "VP of Engineering",
          worksFor: { "@type": "Organization", name: "Elastio", url: "https://elastio.com" },
          affiliation: [
            { "@type": "Organization", name: "AI Agent Lens", url: "https://aiagentlens.com" },
            { "@type": "Organization", name: "Biswise", "@id": "https://biswise.ca/#company", url: "https://biswise.ca" },
          ],
          alumniOf: [...new Set(profile.education.map(({ school }) => school))].map((name) => ({ "@type": "CollegeOrUniversity", name })),
          knowsAbout: ["Cybersecurity", "Ransomware detection", "Database security", "CVE vulnerability remediation", "AI agent security", "Cloud security"],
          sameAs: ["https://anshumanbiswas.com/users/anchoo2kewl", profile.github, profile.linkedin],
        }) }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
