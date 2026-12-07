import type { ReactNode } from 'react'

/** 페이지 내 대단원 섹션: no(01, 02…)를 주면 문서식 번호 라벨이 붙는다 */
export function Section({
  id,
  no,
  title,
  subtitle,
  children,
}: {
  id?: string
  no?: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 py-12 border-t border-slate-200 first:border-t-0">
      {no && <p className="text-lg font-extrabold tracking-[0.2em] text-accent">{no}</p>}
      <h2 className="mt-1 text-2xl font-bold text-ink">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** 상세 페이지 상단 앵커 내비게이션: 긴 페이지에서 원하는 섹션으로 바로 이동 */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className="sticky top-14 z-40 -mx-4 border-b border-slate-100 bg-white/90 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6">
      <div className="flex flex-nowrap gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-500 transition-colors hover:border-accent-line hover:text-accent"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

/** 기술 태그 */
export function Tag({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      className={
        'inline-block rounded-sm px-2.5 py-1 text-sm font-medium ' +
        (accent ? 'bg-accent-soft text-accent-deep' : 'bg-slate-100 text-slate-600')
      }
    >
      {children}
    </span>
  )
}

/** 프로젝트 메타 정보 한 칸 (기간 / 인원 / 역할 등) */
export function MetaItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-slate-400">{label}</dt>
      <dd className="mt-1 text-slate-800">{children}</dd>
    </div>
  )
}

/** 이미지 + 캡션 */
export function Figure({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
}: {
  src: string
  alt: string
  caption?: string
  className?: string
  imgClassName?: string
}) {
  return (
    <figure className={className}>
      <a href={src} target="_blank" rel="noreferrer" title="새 탭에서 원본 보기">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={
            'w-full rounded-md border border-slate-200 bg-white transition-shadow hover:shadow-md ' +
            imgClassName
          }
        />
      </a>
      {caption && (
        <figcaption className="mt-2 text-center text-[0.9rem] text-slate-500">{caption}</figcaption>
      )}
    </figure>
  )
}

/** 코드 블록 */
export function CodeBlock({ title, code }: { title?: string; code: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-slate-200">
      {title && (
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500">
          {title}
        </div>
      )}
      <pre className="overflow-x-auto bg-ink p-4 text-[13px] leading-relaxed text-slate-100">
        <code>{code.trim()}</code>
      </pre>
    </div>
  )
}

/** 강조 숫자 */
export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l-2 border-accent-line px-5 py-2">
      <div className="text-3xl font-extrabold text-accent-deep">{value}</div>
      <div className="mt-1 text-sm text-slate-500">{label}</div>
    </div>
  )
}

/** 펼치기 (긴 상세 설명은 기본으로 접어 가시성 확보) */
export function Expand({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="group rounded-md border border-slate-200 bg-slate-50/50">
      <summary className="flex items-center gap-2 px-4 py-3 font-medium text-slate-600 hover:text-ink">
        <span className="chevron text-accent">▶</span>
        {summary}
      </summary>
      <div className="border-t border-slate-200 px-5 py-4 text-base leading-relaxed text-slate-700">
        {children}
      </div>
    </details>
  )
}

/** 팀 역할 분배: 내 담당 행만 강조해 '내 지분'이 한눈에 보이게 */
export function RoleSplit({
  roles,
}: {
  roles: { role: string; detail: ReactNode; mine?: boolean }[]
}) {
  return (
    <div className="overflow-x-auto rounded-md border border-slate-200">
      <table className="w-full min-w-[480px] text-left">
        <tbody className="divide-y divide-slate-100">
          {roles.map((r) => (
            <tr key={r.role} className={r.mine ? 'bg-accent-soft/70' : ''}>
              <td className="w-14 px-4 py-3 align-top">
                {r.mine && (
                  <span className="whitespace-nowrap text-sm font-bold text-accent-deep">나</span>
                )}
              </td>
              <td
                className={
                  'w-48 px-2 py-3 align-top leading-relaxed ' +
                  (r.mine ? 'font-bold text-accent-deep' : 'font-medium text-slate-600')
                }
              >
                {r.role}
              </td>
              <td
                className={
                  'px-4 py-3 align-top leading-relaxed ' +
                  (r.mine ? 'text-slate-700' : 'text-slate-500')
                }
              >
                {r.detail}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** '왜 이 기술이었나': 도입 이유와 감수한 것을 한 행으로 훑는 표 */
export function WhyTech({
  items,
}: {
  items: { tech: string; why: ReactNode; learned: ReactNode }[]
}) {
  return (
    <div className="overflow-x-auto rounded-md border border-slate-200">
      <table className="w-full min-w-[720px] text-left text-base">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-sm text-slate-500">
            <th className="w-44 px-4 py-3 font-semibold text-ink">기술</th>
            <th className="w-2/5 px-4 py-3 font-semibold">도입 이유</th>
            <th className="px-4 py-3 font-semibold">감수한 것, 알게 된 것</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((t) => (
            <tr key={t.tech}>
              <td className="px-4 py-3.5 align-top font-bold leading-relaxed text-accent-deep">
                {t.tech}
              </td>
              <td className="px-4 py-3.5 align-top leading-relaxed text-slate-700">{t.why}</td>
              <td className="px-4 py-3.5 align-top leading-relaxed text-slate-600">{t.learned}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** 성과와 배운 점: 페이지의 결론. 한 단 눌러 담은 마무리 박스와 큰 마침 문장 */
export function Retrospect({
  gains,
  questions,
  closing,
}: {
  gains: ReactNode[]
  questions: ReactNode[]
  closing?: ReactNode
}) {
  return (
    <div className="rounded-md border-2 border-accent-line bg-accent-soft/50 px-6 py-8 sm:px-10 sm:py-10">
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        <div>
          <h3 className="font-bold text-ink">이 프로젝트가 남긴 것</h3>
          <ul className="mt-4 space-y-2.5">
            {gains.map((g, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed text-slate-700">
                <span className="shrink-0 font-bold text-accent">✓</span>
                <span className="min-w-0">{g}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-ink">마치고 나서 이어진 고민</h3>
          <ul className="mt-4 space-y-2.5">
            {questions.map((q, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed text-slate-600">
                <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span className="min-w-0">{q}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {closing && (
        <p className="mt-8 border-t border-accent-line pt-6 text-lg font-bold leading-relaxed text-ink sm:text-xl">
          {closing}
        </p>
      )}
    </div>
  )
}

/** 라벨 + 본문 한 행 (개요, 측정 환경 등). 기준선을 맞춰 줄이 어긋나지 않게 한다 */
function LabelRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5">
      <span className="w-20 shrink-0 text-sm font-bold text-slate-400">{label}</span>
      <div className="min-w-0 flex-1 leading-relaxed text-slate-700">{children}</div>
    </div>
  )
}

/** 프로젝트 개요: 기획 배경 → 사용 흐름 → 역할을 모든 프로젝트에서 같은 형식으로 */
export function Overview({
  background,
  flow,
  role,
}: {
  background: ReactNode
  flow: string[]
  role: ReactNode
}) {
  return (
    <div className="divide-y divide-slate-100 border-y border-slate-200">
      <LabelRow label="기획 배경">{background}</LabelRow>
      <LabelRow label="사용 흐름">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          {flow.map((f, i) => (
            <span key={f} className="flex items-center gap-2">
              {i > 0 && <span className="text-slate-300">→</span>}
              <span className="rounded-sm bg-slate-100 px-2 py-0.5 text-[0.95rem] text-slate-700">{f}</span>
            </span>
          ))}
        </div>
      </LabelRow>
      <LabelRow label="나의 역할">{role}</LabelRow>
    </div>
  )
}

/** 핵심 성과: 개선 전 → 개선 후를 한 줄씩. 결과 칸만 강조해 숫자가 먼저 읽히게 */
export function BeforeAfter({
  env,
  rows,
}: {
  env?: ReactNode
  rows: { item: string; before: ReactNode; after: ReactNode }[]
}) {
  return (
    <div>
      {env && (
        <p className="mb-3 text-sm text-slate-500">
          <b className="mr-2 text-slate-600">측정 환경</b>
          {env}
        </p>
      )}
      <div className="overflow-x-auto rounded-md border border-slate-200">
        <table className="w-full min-w-[560px] text-left text-base">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-sm text-slate-500">
              <th className="px-4 py-3 font-semibold text-ink">항목</th>
              <th className="px-4 py-3 font-semibold">Before</th>
              <th className="w-6 px-0 py-3" />
              <th className="px-4 py-3 font-semibold text-accent-deep">After</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.item}>
                <td className="px-4 py-3 align-top font-medium text-slate-700">{r.item}</td>
                <td className="px-4 py-3 align-top text-slate-500">{r.before}</td>
                <td className="px-0 py-3 align-top text-center text-accent">→</td>
                <td className="px-4 py-3 align-top font-semibold text-accent-deep">{r.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** 구현 기능: 번호 카드로 "무엇을 만들었나"를 훑게 한다 */
export function Features({ items }: { items: { title: string; lines: ReactNode[] }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((f, i) => (
        <div key={f.title} className="rounded-md border border-slate-200 p-5">
          <div className="flex items-baseline gap-2.5">
            <span className="text-sm font-extrabold text-accent">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-bold text-ink">{f.title}</h3>
          </div>
          <div className="mt-2">
            <Sub items={f.lines} />
          </div>
        </div>
      ))}
    </div>
  )
}

/** 불릿 리스트 (본문용): 점을 첫 줄 중앙에 맞추고, 줄바꿈 시 본문이 첫 글자에 정렬된다 */
export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 leading-relaxed">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-line" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** 개조식 하위 항목 — 굵은 제목 아래 짧은 줄로 나눠 한눈에 읽히게 */
export function Sub({ items, flush = false }: { items: ReactNode[]; flush?: boolean }) {
  return (
    <ul className={(flush ? '' : 'mt-1.5 ') + 'space-y-1.5 text-[0.95rem] leading-relaxed text-slate-700'}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2">
          <span className="shrink-0 text-slate-400">-</span>
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}
