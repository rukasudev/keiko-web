import { Fragment, ReactNode } from 'react'
import { COMMAND } from '@/components/rich-text'

type Block =
  | { kind: 'title' | 'section' | 'text'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }

const INLINE = /(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/
const LINK =
  'font-medium text-[#4752c4] underline underline-offset-2 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-keiko-blue'

const cells = (line: string) =>
  line
    .slice(1, line.lastIndexOf('|'))
    .split('|')
    .map((cell) => cell.trim())

export const anchorOf = (title: string) =>
  title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function blocksOf(source: string): Block[] {
  return source
    .trim()
    .split(/\n{2,}/)
    .map((chunk): Block => {
      const lines = chunk.split('\n')
      if (chunk.startsWith('# ')) return { kind: 'title', text: chunk.slice(2) }
      if (chunk.startsWith('## '))
        return { kind: 'section', text: chunk.slice(3) }
      if (chunk.startsWith('- '))
        return { kind: 'list', items: lines.map((line) => line.slice(2)) }
      if (chunk.startsWith('|'))
        return {
          kind: 'table',
          head: cells(lines[0]),
          rows: lines.slice(2).map(cells),
        }
      return { kind: 'text', text: lines.join(' ') }
    })
}

function inline(text: string): ReactNode {
  return text.split(INLINE).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>
    if (part.startsWith('**'))
      return (
        <strong key={index} className="font-semibold text-slate-900">
          {inline(part.slice(2, -2))}
        </strong>
      )
    if (part.startsWith('`'))
      return (
        <span key={index} className={COMMAND.light}>
          {part.slice(1, -1)}
        </span>
      )
    const [label, href] = part.slice(1, -1).split('](')
    return (
      <a key={index} href={href} className={LINK}>
        {label}
      </a>
    )
  })
}

function Records({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <ul className="border-t border-slate-900/10">
      {rows.map(([subject, ...facts]) => (
        <li
          key={subject}
          className="grid gap-4 border-b border-slate-900/10 py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-8"
        >
          <p>{inline(subject)}</p>
          <dl className="grid gap-4 sm:grid-cols-2">
            {facts.map((fact, index) => (
              <div key={head[index + 1]}>
                <dt className="text-sm font-medium text-slate-500">
                  {head[index + 1]}
                </dt>
                <dd className="text-sm">{inline(fact)}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  )
}

function Pairs({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="w-full border-t border-slate-900/10 text-left">
      <thead className="sr-only">
        <tr>
          {head.map((name) => (
            <th key={name} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([subject, fact]) => (
          <tr
            key={subject}
            className="grid gap-1 border-b border-slate-900/10 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6"
          >
            <th scope="row" className="text-left font-normal">
              {inline(subject)}
            </th>
            <td>{inline(fact)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Markdown({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => {
    if (block.kind === 'title') return null
    if (block.kind === 'section')
      return (
        <h2
          key={index}
          id={anchorOf(block.text)}
          className="scroll-mt-8 pt-8 text-2xl font-bold text-slate-900"
        >
          {block.text}
        </h2>
      )
    if (block.kind === 'list')
      return (
        <ul key={index} className="list-disc space-y-2 pl-5">
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ul>
      )
    if (block.kind === 'table') {
      const Table = block.head.length > 2 ? Records : Pairs
      return <Table key={index} head={block.head} rows={block.rows} />
    }
    return <p key={index}>{inline(block.text)}</p>
  })
}
