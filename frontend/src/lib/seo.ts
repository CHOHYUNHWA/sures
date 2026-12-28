import type { Metadata } from 'next'

export const SITE_URL = 'https://surestax.com'
export const SITE_NAME = '슈어스세무회계'

const OG_IMAGE = {
  url: '/image/og-image.png',
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}

/** sitemap.xml에 포함되는 페이지 경로. 페이지 추가 시 함께 갱신할 것. */
export const SITE_PATHS = ['/', '/about', '/services', '/consultation', '/fees', '/why', '/contact']

interface PageSeo {
  title: string
  description: string
  path: string
}

/** 페이지별 title, description, canonical, 공유 미리보기를 한 번에 생성 */
export function createMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'ko_KR',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

/** 검색엔진용 사업장 정보 (schema.org). 화면의 주소/전화/영업시간과 일치해야 함. */
export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  '@id': `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/image/square_logo.png`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  telephone: '+82-2-6954-7716',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'KR',
    addressRegion: '서울특별시',
    addressLocality: '강동구',
    streetAddress: '천호대로 1024 (힐스테이트천호역젠트리스) 303호',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  hasMap: 'https://map.naver.com/p/entry/place/2083776809',
  sameAs: ['http://pf.kakao.com/_zqepn'],
}
