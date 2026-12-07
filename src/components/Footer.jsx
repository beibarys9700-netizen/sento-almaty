import { useState } from 'react'
import { BRAND } from '../brand.config'
import { T } from '../data'

export default function Footer({ lang, openSize, openCatalog }) {
  const [email, setEmail] = useState('')
  const [ok, setOk] = useState(false)
  const t = T[lang]

  const svcTitle = { RU: 'Сервис и оплата', KZ: 'Сервис және төлем', EN: 'Service & Payment' }[lang]
  const addrTitle = { RU: 'Шоурум в Алматы', KZ: 'Алматыдағы шоурум', EN: 'Almaty Showroom' }[lang]
  const socialTitle = { RU: 'Связь и соцсети', KZ: 'Байланыс және желілер', EN: 'Contact & Social' }[lang]
  const shipTitle = { RU: 'Доставка', KZ: 'Жеткізу', EN: 'Delivery' }[lang]

  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-[13px] font-semibold mb-3">{BRAND.footer.newsletterTitle[lang]}</h4>
            <p className="text-[13px] text-[var(--color-muted)] mb-4 leading-relaxed">{BRAND.footer.newsletterDesc[lang]}</p>
            {ok ? (
              <p className="text-[13px] font-semibold text-[var(--color-accent-dark)]">{BRAND.footer.subscribed[lang]}</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setOk(true) }} className="flex border-b border-[var(--color-ink)]">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  placeholder="Email"
                  className="flex-1 bg-transparent py-2.5 text-[13px] outline-none"
                />
                <button className="px-2 text-sm font-semibold">→</button>
              </form>
            )}
          </div>

          <div>
            <h4 className="text-[13px] font-semibold mb-3">{svcTitle}</h4>
            <ul className="space-y-2.5 text-[13px] text-[var(--color-muted)]">
              <li><button onClick={openCatalog} className="hover:text-[var(--color-ink)]">{t.shop}</button></li>
              <li><button onClick={openSize} className="hover:text-[var(--color-ink)]">{t.size}</button></li>
              <li><a href="#shipping-faq" className="hover:text-[var(--color-ink)]">Kaspi Red / Kaspi Pay</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold mb-3">{addrTitle}</h4>
            <p className="text-[13px] text-[var(--color-muted)] leading-relaxed">
              {BRAND.address[lang]}
            </p>
            <p className="text-[13px] text-[var(--color-muted)] mt-1.5">
              {BRAND.hours[lang]}
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold mb-3">{socialTitle}</h4>
            <ul className="space-y-2.5 text-[13px] text-[var(--color-muted)]">
              <li>
                <a href={BRAND.social.instagram} target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)]">
                  Instagram {BRAND.social.instagramHandle}
                </a>
              </li>
              <li>
                <a href={BRAND.social.whatsapp} target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)]">
                  WhatsApp: {BRAND.social.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold mb-3">{shipTitle}</h4>
            <p className="text-[13px] text-[var(--color-muted)] leading-relaxed">
              {lang === 'KZ'
                ? 'Алматы қ. (курьер / Яндекс), бүкіл Қазақстан және ТМД бойынша.'
                : lang === 'EN'
                  ? 'Almaty (Courier / Yandex), across Kazakhstan & CIS.'
                  : 'По г. Алматы (курьер / Яндекс), по всему Казахстану и СНГ.'}
            </p>
          </div>
        </div>

        <p className="text-[13px] text-[var(--color-muted)] mt-12 pt-6 border-t border-black/10">
          © {new Date().getFullYear()} {BRAND.fullName} · {BRAND.address[lang]}
        </p>
      </div>
    </footer>
  )
}
