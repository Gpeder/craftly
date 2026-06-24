import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
    'inline-flex items-center justify-center rounded-btn font-sans font-medium whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/50 focus-visible:ring-offset-2 focus-visible:ring-offset-base'

const variants: Record<Variant, string> = {
    primary: 'bg-ember text-white hover:bg-ember-dark',
    secondary: 'bg-ink text-base hover:bg-ink/90',
    ghost: 'text-ink hover:bg-surface',
}

const sizes: Record<Size, string> = {
    sm: 'h-8 px-3 text-[13px]',
    md: 'h-10 px-5 text-[15px]',
    lg: 'h-12 px-6 text-[15px]',
}

export function ctaClasses(
    variant: Variant = 'primary',
    size: Size = 'md',
    className?: string,
) {
    return cn(base, variants[variant], sizes[size], className)
}

export function Button({
    variant = 'primary',
    size = 'md',
    className,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant
    size?: Size
}) {
    return <button className={ctaClasses(variant, size, className)} {...props} />
}
