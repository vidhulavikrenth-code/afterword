import Image from 'next/image'
import { cn } from '@/lib/utils'

export function BrandLogo({ size, className, priority }: { size: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/afterword-logo.png"
      alt="afterword. logo"
      width={size}
      height={Math.round(size * (562 / 556))}
      priority={priority}
      className={cn('object-contain', className)}
    />
  )
}
