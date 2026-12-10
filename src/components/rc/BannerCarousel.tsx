import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Banner } from "@/lib/data";
import { cn } from "@/lib/utils";

const tone: Record<Banner["tone"], { wrap: string; label: string; cta: string; text: string }> = {
  brand: { wrap: "bg-primary", label: "bg-sun text-sun-foreground", cta: "bg-sun text-sun-foreground", text: "text-banner-on-brand" },
  sun: { wrap: "bg-sun", label: "bg-primary text-primary-foreground", cta: "bg-primary text-primary-foreground", text: "text-sun-foreground" },
  leaf: { wrap: "bg-leaf-soft", label: "bg-primary text-primary-foreground", cta: "bg-primary text-primary-foreground", text: "text-banner-on-light" },
};

export function PromoBanner({ banner }: { banner: Banner }) {
  const t = tone[banner.tone];
  return (
    <Link
      to="/category/$slug"
      params={{ slug: banner.category }}
      className={cn("relative block h-44 overflow-hidden rounded-3xl", t.wrap)}
    >
      <img src={banner.image} alt="" className="absolute inset-0 h-full w-full object-cover object-right" />
      <div className={cn("relative z-10 flex h-full w-[62%] flex-col justify-center gap-2 p-5", t.text)}>
        <span className={cn("w-fit rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-wider", t.label)}>{banner.label}</span>
        <h3 className="whitespace-pre-line text-xl font-extrabold leading-tight">{banner.title}</h3>
        <p className="text-xs font-semibold opacity-85">{banner.subtitle}</p>
        <span className={cn("mt-1 inline-flex w-fit items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold", t.cta)}>
          {banner.cta} <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

/** Full-width video slide: plays muted while it is the visible slide, then hands back to the slider. */
export function VideoBanner({
  banner,
  selected,
  playing,
  onEnded,
}: {
  banner: Banner;
  selected: boolean;
  playing: boolean;
  onEnded: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!selected) {
      video.pause();
      video.currentTime = 0;
    } else if (playing) {
      void video.play()?.catch(() => undefined);
    } else {
      video.pause();
    }
  }, [selected, playing]);

  return (
    <div className={cn("relative h-44 overflow-hidden rounded-3xl", tone[banner.tone].wrap)}>
      <video
        ref={ref}
        src={banner.video}
        poster={banner.image}
        muted={muted}
        playsInline
        preload="metadata"
        aria-label={banner.title}
        onEnded={onEnded}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        aria-label={muted ? "Turn video sound on" : "Turn video sound off"}
        onClick={() => setMuted((m) => !m)}
        className="absolute bottom-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}

export function BannerCarousel({ banners, interval = 4500 }: { banners: Banner[]; interval?: number }) {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "center" });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const onSelect = useCallback(() => api && setIndex(api.selectedScrollSnap()), [api]);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  // Picture slides advance on a timer; a video slide advances when the video ends.
  const currentIsVideo = Boolean(banners[index]?.video);
  useEffect(() => {
    if (!api || !playing || currentIsVideo) return;
    const t = window.setTimeout(() => api.scrollNext(), interval);
    return () => window.clearTimeout(t);
  }, [api, playing, currentIsVideo, index, interval]);

  return (
    <div>
      <div ref={ref} className="overflow-hidden px-4">
        <div className="flex gap-3">
          {banners.map((b, i) => (
            <div key={b.id} className="min-w-0 flex-[0_0_100%]">
              {b.video ? (
                <VideoBanner banner={b} selected={i === index} playing={playing} onEnded={() => api?.scrollNext()} />
              ) : (
                <PromoBanner banner={b} />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            aria-label={`Show banner ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={cn("h-1.5 rounded-full transition-all", i === index ? "w-6 bg-primary" : "w-1.5 bg-primary/25")}
          />
        ))}
        <button
          type="button"
          aria-label={playing ? "Pause banners" : "Play banners"}
          onClick={() => setPlaying((p) => !p)}
          className="ml-2 grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        </button>
      </div>
    </div>
  );
}
