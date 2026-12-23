import { Button } from '@/components/ui/button'
import { inviteUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

export function InviteButton({
  source,
  label,
  className,
}: {
  source: string
  label: string
  className?: string
}) {
  return (
    <Button
      className={cn(
        'bg-keiko-orange font-bold text-white hover:bg-[#ee8527]',
        className,
      )}
      size="lg"
      asChild
    >
      <a href={inviteUrl(source)} rel="noreferrer noopener" target="_blank">
        {label}
      </a>
    </Button>
  )
}

export function WhiteButton({ href, label }: { href: string; label: string }) {
  return (
    <Button
      className="bg-white font-bold text-foreground hover:bg-white/90"
      size="lg"
      asChild
    >
      <a href={href}>{label}</a>
    </Button>
  )
}
