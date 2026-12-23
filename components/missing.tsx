'use client'

import Image from 'next/image'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { localePath } from '@/lib/site'

const COPY = {
  pt: {
    title: 'Farejei tudo e não achei esta página',
    line: 'O endereço pode ter mudado. Comece pelo início que eu te mostro o resto!',
    action: 'Ir para o início',
  },
  en: {
    title: 'I sniffed everywhere and could not find this page',
    line: 'The address may have changed. Start at the home page and I will show you the rest!',
    action: 'Go to the home page',
  },
}

export function Missing() {
  const lang = useParams<{ lang: string }>()?.lang === 'pt' ? 'pt' : 'en'
  const { title, line, action } = COPY[lang]

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-keiko-bg-primary px-8 py-12 text-center text-white">
      <Image
        src="/KEIKO_01.png"
        alt=""
        width={280}
        height={280}
        priority
        className="w-48 md:w-72"
      />
      <h1 className="max-w-3xl text-balance text-4xl font-black leading-[1.05] md:text-6xl">
        {title}
      </h1>
      <p className="text-balance text-lg font-medium md:text-xl">{line}</p>
      <Button
        size="lg"
        className="bg-keiko-orange font-bold text-white hover:bg-[#ee8527]"
        asChild
      >
        <a href={localePath(lang)}>{action}</a>
      </Button>
    </main>
  )
}
