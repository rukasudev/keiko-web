import { Fragment } from 'react'
import { cn } from '@/lib/utils'

export const COMMAND = {
  light: 'font-semibold text-[#4752c4]',
  dark: 'font-semibold text-[#c9cdfb]',
}

export function RichText({
  text,
  tone = 'light',
  className,
}: {
  text: string
  tone?: keyof typeof COMMAND
  className?: string
}) {
  return (
    <>
      {text.split('`').map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className={cn(COMMAND[tone], className)}>
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  )
}
