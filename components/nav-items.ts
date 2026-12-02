import { Network, SearchCheck, type LucideIcon } from 'lucide-react'

export interface NavItem {
  href: '/' | '/recall'
  label: string
  shortLabel: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Discover & Verify', shortLabel: 'Discover', icon: SearchCheck },
  { href: '/recall', label: 'Recall Network', shortLabel: 'Recall', icon: Network },
]

export function isActive(pathname: string, href: NavItem['href']) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}
