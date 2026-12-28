import type { ReactNode } from 'react'
import { createMetadata } from '@/lib/seo'

// page.tsx가 클라이언트 컴포넌트라 metadata를 export할 수 없어 layout에서 설정
export const metadata = createMetadata({
  title: '세무 상담 절차·자주 묻는 질문 | 슈어스세무회계',
  description: '무료 기초 상담부터 심층 컨설팅, 수임 계약, 사후 관리까지 슈어스세무회계의 상담 절차와 상담료, 성공보수, 비대면 상담에 대한 자주 묻는 질문을 안내합니다.',
  path: '/consultation',
})

export default function ConsultationLayout({ children }: { children: ReactNode }) {
  return children
}
