import { cn } from '@/lib/utils'
import styles from './home.module.css'

const CREST =
  'M385.66 32.03C306.67 11.2 223.78-29.8 143.84-46.61c-82.26-17.34-168.06-16.33-250.45.39-57.84 11.73-114 31.07-172 41.86A600.21 600.21 0 01-600-33.45V59.2H600V35c-67.81 23.12-144.29 15.51-214.34-2.97z'

function Crest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 780 134"
      preserveAspectRatio="none"
      className={cn('block h-full w-[114%] max-w-none', className)}
    >
      <path
        fill="currentColor"
        d={CREST}
        transform="matrix(.82 0 0 .97 491 76.74)"
      />
    </svg>
  )
}

export function Wave({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative -mb-px h-[17vw] max-h-[260px] overflow-hidden',
        className,
      )}
    >
      <Crest
        className={cn('absolute bottom-[1.6vw] left-0 opacity-40', styles.back)}
      />
      <Crest className={cn('absolute bottom-0 left-0', styles.front)} />
    </div>
  )
}
