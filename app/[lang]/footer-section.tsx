import { Label } from '@/components/ui/label'
import type { Dictionary, Locale } from '@/dictionaries'
import { SUPPORT_URL, localePath } from '@/lib/site'

const LINK =
  'relative text-sm before:absolute before:-inset-x-2 before:-inset-y-3'

export default function FooterSection({
  lang,
  copy,
}: {
  lang: Locale
  copy: Dictionary
}) {
  const home = localePath(lang)

  return (
    <>
      <section
        id="footer-section"
        className="container flex flex-col bg-white pt-8 pb-8"
      >
        <div className="grid grid-cols-2 md:flex items-start justify-center md:space-x-24">
          <div className="flex items-center flex-col space-y-4">
            <Label className="text-keiko-gray text-md pb-4">AUUUUUU</Label>
            <a href={home} className={LINK}>
              {copy.links[0]}
            </a>
            <a href={`${home}#day`} className={LINK}>
              {copy.links[1]}
            </a>
            <a href={`${home}#features`} className={LINK}>
              {copy.links[2]}
            </a>
            <a href={`${home}#start`} className={LINK}>
              {copy.links[3]}
            </a>
            <a
              href={SUPPORT_URL}
              rel="noreferrer noopener"
              target="_blank"
              className={LINK}
            >
              {copy.links[4]}
            </a>
          </div>
          <div className="flex items-center flex-col space-y-4">
            <Label className="text-keiko-gray text-md pb-4">Woof woof</Label>
            <a href={localePath(lang, '/terms')} className={LINK}>
              {copy.legal[0]}
            </a>
            <a href={localePath(lang, '/privacy')} className={LINK}>
              {copy.legal[1]}
            </a>
          </div>
        </div>
        <div className="w-full h-1 border-t-2 mt-8 mb-8" />
        <div className="flex justify-center items-center space-x-1">
          <Label className="text-keiko-gray text-sm">
            {copy.copyRight.replace('$year', String(new Date().getFullYear()))}
          </Label>
          <Label className="text-keiko-gray text-sm">{copy.madeBy}</Label>
        </div>
      </section>
    </>
  )
}
