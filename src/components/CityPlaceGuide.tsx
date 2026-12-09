import Header from './Header';
import Footer from './Footer';
import Hero from './Hero';
import { cityPlaces, type CityPlace } from '@/lib/city-places';
import type { Locale } from '@/i18n/routing';
import type { ReactNode } from 'react';

const labels = {
  en: { back: 'Nearby places', history: 'History and things to notice', walk: 'Three stops on foot', management: 'About this place', address: 'Address and entrance', maps: 'Find the entrance on Google Maps', source: 'Visitor information', faq: 'Visitor questions', duration: 'How much time should I set aside?', photo: 'Photograph', basics: 'At a glance', name: 'Local name', type: 'Place type', stay: 'Suggested visit', hours: 'Opening and access', cost: 'Admission and costs', photoTips: 'Two viewpoints for photographs', hotel: 'Where to stay', reviews: 'Visitor reviews on Google Maps', advice: 'Plan your visit', highlights: 'What to look for', more: 'Continue exploring', checked: 'Visitor information checked on 24 November 2026' },
  es: { back: 'Lugares cercanos', history: 'Historia y detalles para observar', walk: 'Tres paradas a pie', management: 'Sobre este lugar', address: 'Dirección y entrada', maps: 'Localizar la entrada en Google Maps', source: 'Información para la visita', faq: 'Preguntas frecuentes', duration: '¿Cuánto tiempo conviene reservar?', photo: 'Fotografía', basics: 'Datos prácticos', name: 'Nombre local', type: 'Tipo de lugar', stay: 'Tiempo de visita', hours: 'Horario y condiciones de acceso', cost: 'Entradas y gastos', photoTips: 'Dos puntos para fotografiar', hotel: 'Dónde alojarse', reviews: 'Opiniones de visitantes en Google Maps', advice: 'Planifica tu visita', highlights: 'Qué observar', more: 'Sigue explorando', checked: 'Información de visita revisada el 24 de noviembre de 2026' },
  zh: { back: '周边景点', history: '历史与现场看点', walk: '三站步行游线', management: '管理与参观安排', address: '地址与入口', maps: '在 Google 地图查找入口', source: '参观资料', faq: '游客常见问答', duration: '这段步行安排多久合适？', photo: '实景摄影', basics: '基础信息', name: '当地正式名称', type: '景点类型', stay: '建议停留', hours: '开放与到访条件', cost: '门票与费用', photoTips: '两个实景拍摄位置', hotel: '附近住宿建议', reviews: '在 Google 地图查看游客评价', advice: '游览建议', highlights: '现场值得观察什么', more: '继续游览', checked: '参观资料核对日期为2026年11月24日' },
};

function Section({title, children}: {title: string; children: ReactNode}) {
  return <section className="mb-10">
    <h2 className="font-display text-2xl font-semibold mb-3">{title}</h2>
    <div className="leading-relaxed" style={{color: 'var(--text-secondary)'}}>{children}</div>
  </section>;
}

export default function CityPlaceGuide({place, locale}: {place: CityPlace; locale: Locale}) {
  const text = place.localized[locale];
  const ui = labels[locale];
  const map = place.mapsUrl ?? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.name + ', ' + place.address);
  const route = place.mapsUrl ?? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(place.name + ', ' + place.address);
  const questions = [...text.faq, [ui.duration, text.timing]];
  const places = Object.entries(cityPlaces);
  const index = places.findIndex(([, other]) => other === place);
  const neighbour = places[(index + 1) % places.length];
  return <>
    <Header overHero />
    <main style={{background: 'var(--bg-primary)'}}>
      <Hero place={{title: text.title, subtitle: text.type, image: place.image, alt: text.title, hours: text.hours, maps: map, reviews: ui.reviews}} />
      <article className="max-w-4xl mx-auto px-4 pt-14 pb-20">
        <nav className="text-sm mb-7"><a className="underline" href={`/${locale}#nearby`}>← {ui.back}</a></nav>
        <Section title={ui.history}><p className="text-lg">{text.intro}</p></Section>
        <Section title={ui.advice}><p>{text.timing}</p></Section>
        <Section title={ui.highlights}><p>{text.fieldnote}</p></Section>
        <div className="rounded-2xl p-6 sm:p-8 mb-9" style={{background:'var(--bg-tertiary)', border:'1px solid var(--border-color)'}}>
          <h2 className="font-display text-2xl font-semibold mb-3">{ui.management}</h2>
          <p className="leading-relaxed mb-3">{text.manager}</p>
          <a href={place.source} className="underline">{ui.source} ↗</a>
        </div>
        <Section title={ui.basics}><dl className="grid sm:grid-cols-2 gap-5">
          {[[ui.name,place.name],[ui.address,place.address],[ui.type,text.type],[ui.stay,place.minutes+' min']].map(([key,value])=><div key={key}><dt className="font-semibold">{key}</dt><dd>{value}</dd></div>)}
        </dl></Section>
        <Section title={ui.hours}><p>{text.hours}</p></Section>
        <Section title={ui.cost}><p>{text.fee}</p></Section>
        <Section title={ui.walk}>
          <ol className="list-decimal pl-6 mb-4 space-y-1">{text.stops.map(stop=><li key={stop}>{stop}</li>)}</ol>
          <p>{text.walk}</p>
        </Section>
        <Section title={ui.photoTips}><p>{text.photography}</p></Section>
        <Section title={ui.hotel}><p>{text.lodging}</p></Section>
        <figure className="mb-9">
          <img className="w-full max-h-[520px] object-contain rounded-2xl" src={place.image} alt={text.title} loading="lazy" />
          <figcaption className="text-xs mt-2"><a href={place.photoSource}>{ui.photo} · {place.photoCredit} · Visita República Dominicana ↗</a></figcaption>
        </figure>
        <Section title={ui.reviews}><a className="underline" href={map}>{text.title} · Google Maps ↗</a></Section>
        <Section title={ui.address}><p>{place.address}</p><a className="underline" href={route}>{ui.maps} ↗</a></Section>
        <Section title={ui.faq}><dl>{questions.map(([q,a])=><div key={q} className="rounded-xl p-4 mb-3" style={{background:'var(--bg-tertiary)'}}><dt className="font-semibold">{q}</dt><dd>{a}</dd></div>)}</dl></Section>
        <Section title={ui.source}><p>{ui.checked}</p><a className="underline" href={place.visitorSource ?? place.source}>{ui.source} ↗</a></Section>
        <Section title={ui.more}><div className="flex flex-wrap gap-5"><a className="underline" href={`/${locale}/nearby/${neighbour[0]}`}>{neighbour[1].localized[locale].title}</a><a className="underline" href={`/${locale}#nearby`}>{ui.back}</a></div></Section>
      </article>
    </main>
    <Footer />
  </>;
}
