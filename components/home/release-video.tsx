'use client'

import { Play } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export type VideoCopy = {
  videoAlt: string
  play: string
  videoFailed: string
}

export function ReleaseVideo({
  lang,
  copy,
  className,
}: {
  lang: string
  copy: VideoCopy
  className?: string
}) {
  const cover = `/videos/v1.${lang}.jpg`
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (started) video.current?.focus({ preventScroll: true })
  }, [started])

  const start = () => {
    const element = video.current
    if (!element) return
    if (failed) element.load()
    setFailed(false)
    setStarted(true)
    element.play().catch(() => undefined)
  }

  const reset = () => {
    setStarted(false)
    video.current?.load()
  }

  const fail = () => {
    setStarted(false)
    setFailed(true)
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-keiko-bg-primary',
        className,
      )}
    >
      <Image
        src={cover}
        alt=""
        fill
        quality={90}
        sizes="(max-width: 1023px) 92vw, 640px"
        className="object-cover"
      />
      <video
        ref={video}
        className={cn(
          'relative block aspect-video w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white',
          !started && 'opacity-0',
        )}
        src={`/videos/v1.${lang}.mp4`}
        poster={started ? cover : undefined}
        width={1280}
        height={720}
        preload="none"
        aria-label={copy.videoAlt}
        controls={started}
        onEnded={reset}
        onError={fail}
        playsInline
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex items-end p-3 focus-visible:outline-none sm:p-8"
        >
          <span className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-keiko-orange px-4 text-sm font-bold text-white transition-colors duration-150 group-hover:bg-[#ee8527] group-focus-visible:ring-4 group-focus-visible:ring-white sm:min-h-14 sm:px-7 sm:text-lg">
            <Play
              className="size-4 fill-current sm:size-5"
              aria-hidden="true"
            />
            {copy.play}
          </span>
        </button>
      )}
      <p
        role="status"
        className={cn(
          'absolute inset-x-0 top-0 bg-black/80 px-4 py-2 text-sm font-medium text-white',
          !failed && 'hidden',
        )}
      >
        {failed && copy.videoFailed}
      </p>
    </div>
  )
}
