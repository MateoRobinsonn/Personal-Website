import { CheckIcon } from './icons'

// A stylised view of the Perfect Pair ingestion pipeline: the hero's quiet
// nod to the backend work. Pure HTML/CSS; one transform animation.
const NODES = [
  { name: 'Cron Trigger', call: 'scheduled(event)', note: 'Cloudflare Workers' },
  { name: 'Google Drive', call: 'listChanged()', note: 'new + modified files' },
  { name: 'Queue', call: 'send({ fileId })', note: 'one message per doc' },
  { name: 'Worker', call: 'toMarkdown(doc)', note: 'Docs · Sheets · Slides · PDF' },
  { name: 'R2 + D1', call: 'upsert(syncState)', note: 'idempotent by file ID' },
]

export function PipelineCard() {
  return (
    <figure className="relative mx-auto w-full max-w-md lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-px rounded-[22px] bg-gradient-to-b from-stone-300/70 to-transparent dark:from-white/15"
      />
      <div className="relative overflow-hidden rounded-[21px] border border-stone-200 bg-white/90 shadow-2xl shadow-stone-900/[0.07] backdrop-blur dark:border-white/[0.07] dark:bg-[#121416]/90 dark:shadow-black/40">
        <div className="flex items-center justify-between border-b border-stone-200/80 px-4 py-3 dark:border-white/[0.06]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-stone-300 dark:bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-300 dark:bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-300 dark:bg-white/15" />
          </div>
          <span className="font-mono text-[11px] text-stone-500 dark:text-stone-500">ingest-pipeline.ts</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-brand-600 dark:text-brand-300">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-brand-400" />
            sync
          </span>
        </div>

        <ol className="relative px-4 py-5 sm:px-5">
          {/* Rail + travelling packet, aligned with the node markers. */}
          <div aria-hidden="true" className="absolute bottom-9 left-[30px] top-9 w-px overflow-hidden bg-stone-200 sm:left-[34px] dark:bg-white/10">
            <div className="packet absolute inset-0">
              <div className="h-10 w-px -translate-y-full bg-gradient-to-b from-transparent to-brand-400" />
            </div>
          </div>

          {NODES.map((node) => (
            <li key={node.name} className="relative flex items-center gap-3.5 py-2">
              <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-stone-200 bg-stone-50 dark:border-white/10 dark:bg-[#181b1e]">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500 dark:bg-brand-300" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-stone-900 dark:text-stone-100">{node.name}</span>
                  <span className="truncate text-[11px] text-stone-400 dark:text-stone-500">{node.note}</span>
                </div>
                <code className="mt-0.5 block truncate font-mono text-[12px] text-stone-500 dark:text-stone-400">
                  {node.call}
                </code>
              </div>
              <CheckIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-brand-500 dark:text-brand-300" />
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-between border-t border-stone-200/80 bg-stone-50/70 px-4 py-2.5 font-mono text-[11px] text-stone-500 sm:px-5 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-stone-500">
          <span>status: synced</span>
          <span>mode: idempotent</span>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-stone-500 dark:text-stone-500">
        The document ingestion pipeline I built at Perfect Pair
      </figcaption>
    </figure>
  )
}
