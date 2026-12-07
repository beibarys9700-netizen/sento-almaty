import { BRAND } from '../brand.config'

const Block = ({ id, title, sub, img, a, b, onClickA, hrefB, onClickB }) => (
  <div id={id} className="relative h-[68vh] min-h-[420px] overflow-hidden text-white bg-[#231F1D]">
    <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-80" />
    <div className="absolute inset-0 bg-black/45" />
    <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
      <p className="text-xs uppercase tracking-[0.2em] mb-2 text-white/85">{sub}</p>
      <h2 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.03em]">{title}</h2>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          onClick={onClickA}
          className="min-h-[44px] bg-black/40 backdrop-blur-sm border border-white/25 text-white px-7 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition"
        >
          {a}
        </button>
        {hrefB ? (
          <a
            href={hrefB}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] flex items-center bg-black/40 backdrop-blur-sm border border-white/25 text-white px-7 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition"
          >
            {b}
          </a>
        ) : (
          <button
            onClick={onClickB}
            className="min-h-[44px] bg-black/40 backdrop-blur-sm border border-white/25 text-white px-7 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition"
          >
            {b}
          </button>
        )}
      </div>
    </div>
  </div>
)

export default function SplitBanner({ openCatalog, openSize }) {
  return (
    <section id="drop" className="grid md:grid-cols-2">
      <Block
        title="Вечерние платья и комплекты"
        sub="SENTO ALMATY · Kaspi Red 0-0-12"
        img="/sento/p2-1.jpg"
        a="Смотреть каталог"
        b="Подобрать размер"
        onClickA={openCatalog}
        onClickB={openSize}
      />
      <Block
        id="community"
        title="Шоурум в ТРЦ «Москва»"
        sub="2 этаж, бутик 216 · 10:00 – 22:00"
        img="/sento/p6-1.jpg"
        a="Записаться на примерку"
        b={`Instagram ${BRAND.social.instagramHandle}`}
        onClickA={() => window.open(BRAND.social.whatsapp, '_blank')}
        hrefB={BRAND.social.instagram}
      />
    </section>
  )
}
