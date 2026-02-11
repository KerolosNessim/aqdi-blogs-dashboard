// components/custom/blogs-table/types.ts
export type BlogRow = {
  id: string
  imageUrl: string
  category: string
  title: string
  active: boolean
  createdAt: string // ISO date string (مثلاً "2026-02-09")
}
