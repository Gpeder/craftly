import { Eyebrow } from '@/components/ui/atom'
import { ctaClasses } from '@/components/ui/cta-button'

const mosaic = [
    { tone: '#F5F0EB', label: 'UI Kit', price: '$29', tall: true },
    { tone: '#EBF0F5', label: 'Template', price: '$14', tall: false },
    { tone: '#F0EFEB', label: 'Presets', price: '$9', tall: false },
    { tone: '#EBF5EF', label: 'Ebook', price: 'Grátis', tall: true },
]
const stats = [
    { value: '12k+', label: 'produtos' },
    { value: '3.4k', label: 'criadores' },
    { value: '98%', label: 'satisfação' },
]

export function Hero() {
    return (
        <section className="mx-auto max-w-content px-5 pb-16 pt-20 md:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-[52%_48%]">
                {/* Título */}
                <div>
                    <Eyebrow>12.000+ produtos digitais disponíveis</Eyebrow>
                    <h1 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.02em] text-ink text-balance sm:text-5xl lg:text-[56px]">
                        Produtos digitais
                        <br />
                        de criadores
                        <br />
                        para criadores.
                    </h1>
                    <p className="mt-5 max-w-[440px] font-sans text-[17px] leading-[1.7] text-muted">
                        Templates, presets, UI kits e ebooks de criadores independentes.
                        Compra segura via Gumroad.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a href="/store" className={ctaClasses('primary', 'md')}>
                            Ver produtos
                        </a>
                        <a href="/store" className={ctaClasses('ghost', 'md')}>
                            Quero vender →
                        </a>
                    </div>

                    <div className="mt-8 flex items-center gap-6">
                        {/* Loop para renderizar as estatísticas e colocar uma barrinha vertical cinza dividindo, menos no primeiro item */}
                        {stats.map((s, i) => (
                            <div key={s.label} className="flex items-center gap-6">
                                {i > 0 && <span className="h-8 w-px bg-border" aria-hidden="true" />}
                                <div>
                                    <span className="font-display text-[15px] font-semibold text-ink">
                                        {s.value}
                                    </span>{' '}
                                    <span className="font-sans text-[13px] text-muted">{s.label}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mosaico */}
                <div className="grid grid-cols-2 gap-3 md:grid-cols-2">
                    {/* Fazendo um map pra renderizar os cards com cor de fundo diferente baseado no tom do objeto */}
                    {mosaic.map((m) => (
                        <div
                            key={m.label}
                            className={`flex flex-col justify-between rounded-card border-[0.5px] border-border p-4 ${m.tall ? 'h-52' : 'h-40 self-end'
                                }`}
                            style={{ backgroundColor: m.tone }}
                        >
                            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-ink/40">
                                {m.label}
                            </span>
                            <span className="font-display text-[18px] font-bold text-ink">{m.price}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
