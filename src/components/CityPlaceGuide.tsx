import Header from './Header';
import Footer from './Footer';
import type { CityPlace } from '@/lib/city-places';
import type { Locale } from '@/i18n/routing';

const labels = {
  en: { back: 'Nearby places', history: 'History and things to notice', walk: 'Walking route', management: 'About this place', address: 'Address and entrance', maps: 'Find this entrance on Google Maps', source: 'Visitor information', faq: 'Visitor questions', duration: 'How much time should I set aside?', photo: 'Photograph' },
  es: { back: 'Lugares cercanos', history: 'Historia y detalles para observar', walk: 'Recorrido a pie', management: 'Sobre este lugar', address: 'Dirección y entrada', maps: 'Localizar esta entrada en Google Maps', source: 'Información para la visita', faq: 'Preguntas frecuentes', duration: '¿Cuánto tiempo conviene reservar?', photo: 'Fotografía' },
  zh: { back: '周边景点', history: '历史与现场看点', walk: '步行游线', management: '管理与参观安排', address: '地址与入口', maps: '在 Google 地图查找本景点入口', source: '参观资料', faq: '游客常见问答', duration: '这段步行安排多久合适？', photo: '实景摄影' },
};
export default function CityPlaceGuide({place, locale}: {place: CityPlace; locale: Locale}) {
  const text = place.localized[locale];
  const ui = labels[locale];
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.name + ', ' + place.address);
  const questions = [...text.faq, [ui.duration, text.timing]];
  return <><Header /><main className="pt-28 pb-20 px-4" style={{background: 'var(--bg-primary)'}}>
    <article className="max-w-4xl mx-auto">
      <a className="text-sm hover:underline" style={{color: 'var(--accent)'}} href={`/${locale}#nearby`}>← {ui.back}</a>
      <h1 className="font-display text-4xl sm:text-5xl font-bold my-6">{text.title}</h1>
      <figure className="mb-9">
        <img className="w-full max-h-[430px] object-cover rounded-2xl" src={place.image} alt={text.title} />
        <figcaption className="text-xs mt-2"><a href={place.photoSource}>{ui.photo} · {place.photoCredit} · Visita República Dominicana ↗</a></figcaption>
      </figure>
      <section className="mb-9"><h2 className="font-display text-2xl font-semibold mb-3">{ui.history}</h2><p className="text-lg leading-relaxed">{text.intro}</p></section>
      <section className="rounded-2xl p-6 sm:p-8 mb-9" style={{background:'var(--bg-tertiary)', border:'1px solid var(--border-color)'}}>
        <h2 className="font-display text-2xl font-semibold mb-3">{ui.management}</h2><p className="leading-relaxed mb-3">{text.manager}</p>
        <a href={place.source} className="hover:underline" style={{color:'var(--accent)'}}>{ui.source} ↗</a>
      </section>
      <section className="mb-9"><h2 className="font-display text-2xl font-semibold mb-3">{ui.walk}</h2><p className="leading-relaxed">{text.walk}</p></section>
      <section className="mb-9"><h2 className="font-display text-2xl font-semibold mb-3">{ui.address}</h2><p>{place.address}</p>
        <a className="hover:underline" href={map} style={{color:'var(--accent)'}}>{ui.maps} ↗</a>
      </section>
      <section className="mb-10"><h2 className="font-display text-2xl font-semibold mb-3">{ui.faq}</h2><dl>
        {questions.map(([q,a])=><div key={q} className="rounded-xl p-4 mb-3" style={{background:'var(--bg-tertiary)'}}><dt className="font-semibold">{q}</dt><dd>{a}</dd></div>)}
      </dl></section>
      <a href={`/${locale}#nearby`} className="hover:underline">← {ui.back}</a>
    </article>
  </main><Footer /></>;
}
