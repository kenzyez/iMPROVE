import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" className="h-6 w-6 text-primary" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
              <circle cx="16" cy="16" r="5" fill="currentColor" />
              <circle cx="26" cy="8" r="1.5" fill="currentColor" />
            </svg>
            <span className="font-mono text-sm font-semibold tracking-[0.25em]">IMPROVE</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Премиальная игровая периферия, созданная для тех, кто улучшает свою игру каждый день.
          </p>
        </div>

        <FooterColumn
          title="Продукты"
          links={[
            { href: "/products?category=mice", label: "Мыши" },
            { href: "/products?category=keyboards", label: "Клавиатуры" },
            { href: "/products?category=headsets", label: "Наушники" },
            { href: "/products?category=mousepads", label: "Коврики" },
            { href: "/products?category=controllers", label: "Контроллеры" },
            { href: "/products?category=microphones", label: "Микрофоны" },
          ]}
        />

        <FooterColumn
          title="Поддержка"
          links={[
            { href: "/support", label: "Центр помощи" },
            { href: "/support#warranty", label: "Гарантия" },
            { href: "/support#shipping", label: "Доставка" },
            { href: "/support#contact", label: "Связаться" },
          ]}
        />

        <FooterColumn
          title="Компания"
          links={[
            { href: "#", label: "О нас" },
            { href: "#", label: "Сообщество" },
            { href: "#", label: "Блог" },
            { href: "#", label: "Карьера" },
          ]}
        />
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
          <p>© {new Date().getFullYear()} Improve. Все права защищены.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">
              Политика конфиденциальности
            </Link>
            <Link href="#" className="hover:text-foreground">
              Условия
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string }[]
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-foreground">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
