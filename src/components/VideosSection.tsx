import { useRef, useState, type CSSProperties } from 'react';
import { BUSINESS, VIDEOS } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { InstagramIcon, PlayIcon } from './Icons';

export function VideosSection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const hasPlayedRef = useRef<Record<string, boolean>>({});
  const [activeId, setActiveId] = useState<string | null>(null);

  const pauseOthers = (currentId: string) => {
    for (const [id, el] of Object.entries(videoRefs.current)) {
      if (id !== currentId && el && !el.paused) {
        el.pause();
      }
    }
  };

  const handlePlayRequest = (id: string) => {
    pauseOthers(id);
    const target = videoRefs.current[id];
    if (!target) return;
    if (!hasPlayedRef.current[id]) {
      hasPlayedRef.current[id] = true;
      try {
        target.currentTime = 0;
      } catch {
        // Ignore seek errors before readyState allows it
      }
    }
    const playPromise = target.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore browser autoplay rejection if triggered programmatically
      });
    }
    setActiveId(id);
  };

  return (
    <section
      id="na-pratica"
      ref={ref}
      className="py-16 sm:py-24 border-t border-[#E8E4DC] dark:border-[#2A3327]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="reveal-item max-w-2xl"
          data-visible={visible}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC] [text-wrap:balance]">
            Na Prática
          </h2>
          <p className="mt-3 text-base text-[#5A6153] dark:text-[#B4B9AE] leading-relaxed">
            Resultados reais, acabamentos de perto e o ritmo diário dentro da
            Barbearia Sr. Sena.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEOS.map((video, idx) => {
            const isPlaying = activeId === video.id;

            return (
              <article
                key={video.id}
                data-visible={visible}
                style={{ '--reveal-delay': `${idx * 35}ms` } as CSSProperties}
                className="reveal-item flex flex-col overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white dark:border-[#2A3327] dark:bg-[#181E16]"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#181E16]">
                  <video
                    ref={(el) => {
                      videoRefs.current[video.id] = el;
                    }}
                    src={`${video.src}#t=${video.previewTime}`}
                    preload="metadata"
                    playsInline
                    controls={isPlaying}
                    onPlay={() => {
                      pauseOthers(video.id);
                      setActiveId(video.id);
                    }}
                    onPause={() => {
                      setActiveId((prev) => (prev === video.id ? null : prev));
                    }}
                    onEnded={() => {
                      setActiveId((prev) => (prev === video.id ? null : prev));
                    }}
                    aria-label={`Vídeo: ${video.title}`}
                    className="h-full w-full object-cover"
                  />

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={() => handlePlayRequest(video.id)}
                      aria-label={`Reproduzir vídeo ${video.title}`}
                      className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#111510]/70 via-[#111510]/15 to-transparent cursor-pointer"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#3F4D30]/90 text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                        <PlayIcon className="w-7 h-7 translate-x-0.5" />
                      </span>
                      <span className="mt-3 text-xs font-semibold tracking-wide text-white/95">
                        Assistir vídeo
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#1C2018] dark:text-[#F4F2EC]">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
                    {video.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-start sm:justify-center">
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[#3F4D30] hover:text-[#313D25] dark:text-[#C6A76F] dark:hover:text-[#DFC493] transition-colors duration-200"
          >
            <InstagramIcon className="w-5 h-5 shrink-0" />
            <span>Ver mais no Instagram ({BUSINESS.instagramHandle})</span>
          </a>
        </div>
      </div>
    </section>
  );
}
