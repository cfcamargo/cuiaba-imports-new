"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Center } from "@astryxdesign/core/Center";
import { Icon } from "@astryxdesign/core/Icon";

/**
 * Vídeo "leve": mostra só a miniatura e carrega o player do YouTube quando a pessoa clica.
 * Economiza ~1 MB de JavaScript na abertura da página.
 */
export default function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl bg-inverted">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Assistir vídeo: ${title}`}
          className="group relative size-full cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="size-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
          />
          <Center className="absolute inset-0">
            <Center className="size-16 rounded-full bg-error text-on-error shadow-lg transition-transform group-hover:scale-110">
              <Icon icon={Play} size="lg" />
            </Center>
          </Center>
        </button>
      )}
    </AspectRatio>
  );
}
