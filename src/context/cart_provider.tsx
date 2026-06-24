'use client'

import { createContext, useContext, useMemo, useState, useCallback } from 'react'

export type CartItem = {
    slug: string
    name: string
    price: number
    thumbTone: string
    creatorName: string
}

type CartContextValue = {
    items: CartItem[]
    isOpen: boolean
    count: number
    subtotal: number
    addItem: (item: CartItem) => void
    removeItem: (slug: string) => void
    openCart: () => void
    closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isOpen, setIsOpen] = useState(false)

    const addItem = useCallback((item: CartItem) => {
        setItems((prev) => {
            if (prev.some((i) => i.slug === item.slug)) return prev
            return [...prev, item]
        })
        setIsOpen(true)
    }, [])

    const removeItem = useCallback((slug: string) => {
        setItems((prev) => prev.filter((i) => i.slug !== slug))
    }, [])

    const openCart = useCallback(() => setIsOpen(true), [])
    const closeCart = useCallback(() => setIsOpen(false), [])

    const value = useMemo<CartContextValue>(
        () => ({
            items,
            isOpen,
            count: items.length,
            subtotal: items.reduce((sum, i) => sum + i.price, 0),
            addItem,
            removeItem,
            openCart,
            closeCart,
        }),
        [items, isOpen, addItem, removeItem, openCart, closeCart],
    )

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within CartProvider')
    return ctx
}
