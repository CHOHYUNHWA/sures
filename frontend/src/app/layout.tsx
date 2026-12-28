import type { Metadata } from 'next'
import Script from 'next/script'
import { Header, Footer } from '@/components/layout'
import { FloatingKakao } from '@/components/ui'
import { SITE_NAME, SITE_URL, businessJsonLd } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  keywords: ['세무사', '세무회계', '세금', '세무상담', '강동구', '천호동', '슈어스'],
  icons: {
    icon: '/image/square_logo.png',
    apple: '/image/square_logo.png',
  },
  verification: {
    other: {
      'naver-site-verification': 'd9575a2a05a4a7798e26c510f6491c9e9ed17437',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CTM344P514"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('consent', 'default', {
              analytics_storage: 'granted'
            });
            gtag('config', 'G-CTM344P514');
          `}
        </Script>
      </head>
      <body>
        <div className="page-wrapper">
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingKakao />
        </div>
      </body>
    </html>
  )
}
