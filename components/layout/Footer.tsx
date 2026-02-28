import Link from "next/link";
import { siteConfig } from "@/content/site-content";

const footerLinks = [
  { href: "/catalog", label: "Каталог" },
  { href: "/services/installation", label: "Установка" },
  { href: "/services/maintenance", label: "Обслуживание" },
  { href: "/new-buildings", label: "Новостройки" },
  { href: "/business", label: "Бизнес" },
  { href: "/cases", label: "Кейсы" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
  { href: "/offer", label: "Коммерческое предложение" },
];

export function Footer() {
  return (
    <footer className="bg-sand-900 text-sand-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-bold text-white">
              ТермоРай
            </Link>
            <p className="mt-3 text-sm text-sand-300 max-w-xs">
              Продажа и профессиональная установка кондиционеров в Новороссийске
              и Краснодарском крае. 16 лет опыта, гарантия на монтаж.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Навигация</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Контакты</h3>
            <a
              href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
              className="block text-sand-300 hover:text-white transition-colors font-semibold"
              data-calltracking="main-phone"
            >
              {siteConfig.phone}
            </a>
            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 text-sand-300 hover:text-white transition-colors text-sm"
            >
              <span>Написать в Telegram</span>
            </a>
            <p className="mt-3 text-sm text-sand-400">{siteConfig.address}</p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Реквизиты</h3>
            <p className="text-sm text-sand-400">
              ИП Иванов Иван Иванович
              <br />
              ИНН 123456789012
              <br />
              ОГРНИП 123456789012345
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-sand-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/privacy" className="text-sand-400 hover:text-white">
              Политика конфиденциальности
            </Link>
            <Link href="/privacy#pd" className="text-sand-400 hover:text-white">
              Согласие на обработку ПД
            </Link>
          </div>
          <p className="text-sand-500 text-sm">
            © {new Date().getFullYear()} ТермоРай. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
