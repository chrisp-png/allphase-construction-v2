import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/coreContent.json';

/**
 * PR-289: shared body copy for core pages (src/data/coreContent.json).
 * prerender-static.mjs renders the same JSON into the static HTML and builds
 * the FAQPage JSON-LD from the same `faqs`, so visible copy and schema match.
 * Mini-markup: **bold** and [text](url).
 */
type Item = { h3: string; p: string };
type Table = { head: string[]; rows: string[][] };
export type CoreSection = { id: string; h2: string; paras?: string[]; table?: Table; items?: Item[]; list?: string[]; after?: string[] };
export type CoreFaq = { question: string; answer: string };
type PageContent = { intro?: string; sections?: CoreSection[]; faqs?: CoreFaq[]; quickAnswers?: CoreFaq[] };

const PAGES = content as unknown as Record<string, PageContent>;

export function getCoreContent(page: string): PageContent {
  return PAGES[page] || {};
}

export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++} className="text-white">{m[1]}</strong>);
    else if (m[3].startsWith('/')) out.push(<Link key={k++} to={m[3]} className="text-red-400 underline hover:text-red-300">{m[2]}</Link>);
    else out.push(<a key={k++} href={m[3]} target="_blank" rel="noopener noreferrer" className="text-red-400 underline hover:text-red-300">{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function CoreContentSections({ page, only }: { page: string; only?: string[] }) {
  const sections = (getCoreContent(page).sections || []).filter((s) => !only || only.includes(s.id));
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{s.h2}</h2>
            {s.paras?.map((p, i) => <p key={i} className="text-zinc-300 leading-relaxed mb-4">{inline(p)}</p>)}
            {s.table && (
              <div className="overflow-x-auto my-6">
                <table className="w-full border-collapse bg-zinc-900 rounded-xl border border-zinc-800 text-zinc-200 text-sm md:text-base">
                  <thead>
                    <tr className="bg-zinc-800">
                      {s.table.head.map((h, i) => <th key={i} className="px-4 py-3 text-left font-semibold text-white">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, i) => (
                      <tr key={i} className="border-t border-zinc-800">
                        {r.map((c, j) => <td key={j} className={`px-4 py-3 align-top ${j === 0 ? 'font-semibold text-white' : ''}`}>{inline(c)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.items && (
              <div className="grid gap-4 md:grid-cols-2 my-6">
                {s.items.map((it) => (
                  <div key={it.h3} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                    <h3 className="font-bold text-white mb-2">{it.h3}</h3>
                    <p className="text-zinc-300 leading-relaxed">{inline(it.p)}</p>
                  </div>
                ))}
              </div>
            )}
            {s.list && (
              <ul className="list-disc pl-6 space-y-2 text-zinc-300 leading-relaxed my-4">
                {s.list.map((li, i) => <li key={i}>{inline(li)}</li>)}
              </ul>
            )}
            {s.after?.map((p, i) => <p key={i} className="text-zinc-300 leading-relaxed mt-4">{inline(p)}</p>)}
          </div>
        </section>
      ))}
    </>
  );
}

export function CoreFaqList({ page, dark = true }: { page: string; dark?: boolean }) {
  const faqs = getCoreContent(page).faqs || [];
  return (
    <div className="space-y-6">
      {faqs.map((f) => (
        <Fragment key={f.question}>
          <div className={dark ? 'bg-zinc-900 border border-zinc-800 rounded-xl p-6' : 'bg-white border border-gray-200 rounded-lg p-6'}>
            <h3 className={dark ? 'text-xl font-bold text-white mb-3' : 'text-lg font-bold text-gray-900 mb-3'}>{f.question}</h3>
            <p className={dark ? 'text-zinc-300 leading-relaxed' : 'text-gray-700 leading-relaxed'}>{inline(f.answer)}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/**
 * PR-322: "Quick answers" block (coreContent `quickAnswers`). The prerender lists the
 * same questions first in the page's FAQPage JSON-LD, word for word.
 */
export function QuickAnswers({ page }: { page: string }) {
  const qa = getCoreContent(page).quickAnswers || [];
  if (!qa.length) return null;
  return (
    <div className="max-w-4xl my-8 bg-black/30 border border-zinc-700 rounded-xl p-6 text-left">
      <h2 className="text-2xl font-bold text-white mb-4">Quick answers</h2>
      <div className="space-y-4">
        {qa.map((f) => (
          <div key={f.question}>
            <h3 className="text-lg font-bold text-white mb-1">{f.question}</h3>
            <p className="text-zinc-300 leading-relaxed">{inline(f.answer)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
