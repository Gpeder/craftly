import { Trash2, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/cta-button'
import { useCart } from '@/context/cart_provider'
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from '@/components/ui/sheet'

export function formatPrice(price: number) {
    return price === 0 ? 'Grátis' : `$${price}`
}

export function CartDrawer() {
    const { items, isOpen, count, subtotal, removeItem, closeCart } = useCart()

    return (
        <Sheet open={isOpen} onOpenChange={(open) => { if (!open) closeCart() }}>
            <SheetContent
                side="right"
                showCloseButton={false}
                className="flex w-full max-w-[400px] flex-col gap-0 p-0 bg-base border-l border-border"
            >
                <SheetHeader className="flex h-14 flex-row items-center justify-between border-b border-border px-5 py-0">
                    <SheetTitle className="font-display text-[16px] font-semibold text-ink">
                        Carrinho ({count})
                    </SheetTitle>
                    <button
                        type="button"
                        aria-label="Fechar carrinho"
                        onClick={closeCart}
                        className="flex size-8 items-center justify-center rounded-btn text-muted transition-colors duration-150 hover:text-ink"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </SheetHeader>

                {items.length === 0 ? (
                    <EmptyCart onBrowse={closeCart} />
                ) : (
                    <>
                        <div className="flex-1 overflow-y-auto">
                            {items.map((item) => (
                                <div
                                    key={item.slug}
                                    className="flex items-center gap-3 border-b border-border px-[18px] py-3.5"
                                >
                                    <div
                                        className="size-10 shrink-0 rounded-btn"
                                        style={{ backgroundColor: item.thumbTone }}
                                        aria-hidden="true"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-sans text-[13px] font-medium text-ink">
                                            {item.name}
                                        </p>
                                        <p className="font-sans text-[12px] font-medium text-ember">
                                            {formatPrice(item.price)}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        aria-label={`Remover ${item.name}`}
                                        onClick={() => removeItem(item.slug)}
                                        className="text-hint transition-colors duration-150 hover:text-ink"
                                    >
                                        <Trash2 className="size-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <SheetFooter className="border-t border-border px-5 py-5">
                            <div className="flex w-full items-center justify-between">
                                <span className="font-sans text-[13px] text-muted">Subtotal</span>
                                <span className="font-display text-[20px] font-bold text-ink">
                                    {formatPrice(subtotal)}
                                </span>
                            </div>
                            <Button className="mt-4 w-full">Finalizar compra</Button>
                            <p className="mt-2 text-center font-sans text-[12px] text-hint">
                                Pagamento seguro via Gumroad
                            </p>
                        </SheetFooter>
                    </>
                )}
            </SheetContent>
        </Sheet>
    )
}

function EmptyCart({ onBrowse }: { onBrowse: () => void }) {
    return (
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="size-12 text-hint" strokeWidth={1.25} aria-hidden="true" />
            <p className="mt-4 font-display text-[18px] font-semibold text-ink">Seu carrinho está vazio</p>
            <p className="mt-1 font-sans text-[14px] text-muted">Explore a loja e adicione produtos</p>
            <a href="/store" onClick={onBrowse}>
                <Button variant="ghost" className="mt-4">
                    Ver produtos
                </Button>
            </a>
        </div>
    )
}
