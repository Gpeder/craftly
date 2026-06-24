import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

import { Badge as ShadcnBadge } from '@/components/ui/badge'

/* Category badge */
export function CategoryBadge({
    children,
    className,
}: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <ShadcnBadge variant="ember" className={className}>
            {children}
        </ShadcnBadge>
    )
}

/* Badge dark */
export function Badge({
    children,
    tone = 'dark',
    className,
}: {
    children: React.ReactNode
    tone?: 'dark' | 'neutral'
    className?: string
}) {
    return (
        <ShadcnBadge variant={tone === 'dark' ? 'default' : 'secondary'} className={className}>
            {children}
        </ShadcnBadge>
    )
}

/* stars */
export function RatingStars({
    rating,
    count,
    className,
}: {
    rating: number
    count?: number
    className?: string
}) {
    return (
        <span
            className={cn('inline-flex items-center gap-1 font-sans text-[11px] text-hint', className)}
        >
            <Star className="size-3 fill-ember text-ember" aria-hidden="true" />
            <span className="font-medium text-ink">{rating.toFixed(1)}</span>
            {count !== undefined && <span className="text-hint">· {count}</span>}
        </span>
    )
}

/* Category nome */
export function Eyebrow({
    children,
    className,
}: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <span
            className={cn(
                'font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-ember',
                className,
            )}
        >
            {children}
        </span>
    )
}

/* Divider */
export function Divider({ className }: { className?: string }) {
    return <hr className={cn('border-0 border-t border-border', className)} />
}
