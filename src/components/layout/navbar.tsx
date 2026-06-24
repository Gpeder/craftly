import { Search, ShoppingCart } from 'lucide-react'
import { ctaClasses } from '@/components/ui/cta-button'
import { useCart } from '@/context/cart_provider'

const navLinks = [
    { label: 'Loja', href: '/store' },
    { label: 'Criadores', href: '/creator/studioloom' },
    { label: 'Categorias', href: '/store' },
    { label: 'Planos', href: '/store' },
]

export function Navbar() {
    const { openCart, count } = useCart()

    return (
        <header className="sticky top-0 z-40 h-16 border-b-[0.5px] border-border bg-base">
            <div className="mx-auto flex h-full max-w-content items-center justify-between px-5 md:px-10">
                {/* Logo */}
                <a href="/" className="font-display text-[22px] font-bold tracking-[-0.01em] text-ink">
                    Craftly<span className="text-ember">.</span>
                </a>

                {/*nav */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="font-sans text-[15px] font-medium text-muted transition-colors duration-150 hover:text-ink"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* botoes */}
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        aria-label="Buscar produtos"
                        className="flex size-9 items-center justify-center rounded-btn text-muted transition-colors duration-150 hover:text-ink"
                    >
                        <Search className="size-5" />
                    </button>

                    <button
                        type="button"
                        aria-label="Abrir carrinho"
                        onClick={openCart}
                        className="relative flex size-9 items-center justify-center rounded-btn text-muted transition-colors duration-150 hover:text-ink"
                    >
                        <ShoppingCart className="size-5" />
                        {count > 0 && (
                            <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-ember text-[10px] font-bold text-white">
                                {count}
                            </span>
                        )}
                    </button>

                    <a href="/store" className={ctaClasses('primary', 'sm', 'hidden sm:inline-flex')}>
                        Comece a vender
                    </a>
                </div>
            </div>
        </header>
    )
}
