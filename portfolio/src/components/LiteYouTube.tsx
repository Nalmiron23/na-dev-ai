import { Play } from 'lucide-react'
import { useState } from 'react'

type Props = {
  id: string
  title: string
}

export default function LiteYouTube({ id, title }: Props) {
  const [active, setActive] = useState(false)
  const thumb = `https://img.youtube.com/vi/${id}/hqdefault.jpg`
  const embed = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`

  return (
    <div className="relative aspect-video rounded-[28px] overflow-hidden bg-bg-elev group shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
      {active ? (
        <iframe
          src={embed}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Play: ${title}`}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={thumb}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base/80 via-bg-base/10 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 rounded-full bg-brand-gradient text-bg-base flex items-center justify-center shadow-glow transition-transform group-hover:scale-110">
              <Play size={26} fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
