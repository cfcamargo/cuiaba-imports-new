"use client";

import { getImageProps } from "next/image";
import NextLink from "next/link";
import { useEffect, useRef, useState } from "react";
import { Carousel, type CarouselHandle } from "@astryxdesign/core/Carousel";
import { Pagination } from "@astryxdesign/core/Pagination";
import { VStack } from "@astryxdesign/core/VStack";
import { whatsappUrl } from "@/lib/site";

interface Slide {
  name: string;
  desktop: string;
  mobile: string;
  href: string;
  external?: boolean;
}

const SLIDES: Slide[] = [
  {
    name: "Novo iPhone 16",
    desktop: "/banners/iphone.png",
    mobile: "/banners/m-iphone.png",
    href: "/shop?title=iphone%2016",
  },
  {
    name: "Alexa e dispositivos Echo",
    desktop: "/banners/alexa.png",
    mobile: "/banners/m-alexa.png",
    href: "/shop?title=echo",
  },
  {
    name: "Perfumes árabes",
    desktop: "/banners/perfumes.png",
    mobile: "/banners/m-perfumes.png",
    href: "/shop?categorie=Perfumes%20%C3%A1rabes",
  },
  {
    // Não há produtos Starlink ativos na planilha: o banner leva direto para o WhatsApp
    name: "Starlink",
    desktop: "/banners/starlink.png",
    mobile: "/banners/m-starlink.png",
    href: whatsappUrl("Olá! Vi o banner da Starlink no site e gostaria de um orçamento."),
    external: true,
  },
];

const AUTOPLAY_MS = 6000;

function SlidePicture({ slide, priority }: { slide: Slide; priority: boolean }) {
  const common = { alt: slide.name, sizes: "(max-width: 1280px) 100vw, 1280px", priority, quality: 85 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: slide.desktop, width: 1600, height: 400 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: slide.mobile, width: 1080, height: 1350 });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source media="(max-width: 767px)" srcSet={mobile} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} className="block aspect-[4/5] w-full object-cover md:aspect-[4/1]" />
    </picture>
  );
}

export default function HeroCarousel() {
  const handleRef = useRef<CarouselHandle>(null);
  const slideRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // descobre qual slide está visível (funciona com arraste, setas e autoplay)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = slideRefs.current.indexOf(entry.target as HTMLAnchorElement);
            if (index >= 0) setCurrent(index);
          }
        }
      },
      { threshold: 0.6 }
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const handle = handleRef.current;
      if (!handle) return;
      if (handle.canScrollNext()) handle.scrollNext();
      else handle.scrollTo(0);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <VStack
      gap={3}
      hAlign="center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <VStack className="w-full overflow-hidden rounded-xl">
        <Carousel
        label="Destaques da loja"
        handleRef={handleRef}
        gap={0}
        padding={0}
        hasSnap
        hasLoop
        hasEdgeFade={false}
        className="w-full [&_[aria-roledescription=slide]]:w-full [&_[aria-roledescription=slide]]:shrink-0"
      >
        {SLIDES.map((slide, i) => (
          <NextLink
            key={slide.name}
            href={slide.href}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            aria-label={slide.name}
            target={slide.external ? "_blank" : undefined}
            rel={slide.external ? "noopener noreferrer" : undefined}
            className="block w-full bg-muted"
          >
            <SlidePicture slide={slide} priority={i === 0} />
          </NextLink>
        ))}
        </Carousel>
      </VStack>
      <Pagination
        variant="dots"
        label="Escolher destaque"
        page={current + 1}
        totalPages={SLIDES.length}
        onChange={(page) => handleRef.current?.scrollTo(page - 1)}
        size="sm"
      />
    </VStack>
  );
}
