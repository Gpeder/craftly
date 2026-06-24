const columns = [
    {
        title: 'Marketplace',
        links: ['Ver tudo', 'UI Kits', 'Templates', 'Presets', 'Novidades da semana'],
    },
    {
        title: 'Criadores',
        links: ['Comece a vender', 'Guia do criador', 'Repasses', 'Comunidade'],
    },
    {
        title: 'Empresa',
        links: ['Sobre', 'Blog', 'Contato', 'Termos'],
    },
]

export function Footer() {
    return (
        <footer className="bg-ink text-base">
            <div className="mx-auto max-w-content px-5 pb-10 pt-16 md:px-10">
                <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
                    <div className="col-span-2 md:col-span-1">
                        <p className="font-display text-[20px] font-bold">
                            Craftly<span className="text-ember">.</span>
                        </p>
                        <p className="mt-3 max-w-[220px] font-sans text-[14px] leading-relaxed text-base/60">
                            Produtos digitais de criadores independentes para criadores.
                        </p>
                    </div>

                    {columns.map((col) => (
                        <div key={col.title}>
                            <p className="mb-3 font-sans text-[14px] font-semibold uppercase tracking-[0.08em] text-hint">
                                {col.title}
                            </p>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="/store"
                                            className="font-sans text-[14px] text-hint transition-colors duration-150 hover:text-base"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-[0.5px] border-white/10 pt-6 sm:flex-row sm:items-center">
                    <p className="font-sans text-[12px] text-hint">
                        © {new Date().getFullYear()} Craftly. Todos os direitos reservados.
                    </p>
                    <p className="font-sans text-[12px] text-hint">Integrado à API do Gumroad</p>
                </div>
            </div>
        </footer>
    )
}
