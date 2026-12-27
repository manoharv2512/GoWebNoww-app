import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Flex, Text, UnstyledButton } from "@mantine/core";
import { useHover, useReducedMotion } from "@mantine/hooks";

/* -------------------------------------------------------------------------- */
/*  Data – replace the src values with your own images / video                */
/* -------------------------------------------------------------------------- */

type Slide = { src: string; caption: string };

const STANDEES: Slide[] = [
  { src: "https://lh3.googleusercontent.com/d/13QXWyN3xYb23MCjLLX2u9JE95Q1DHD6g", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/1zi6yKfIW-G830lWypYV4ZAS6-wGvmr_1", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/1fVsAm5Q9IUFYD4mixIERX5TbMUc8y4oY", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/1XwlKayvr2HzsO-SXxPQFSkAWzcRhQ7BD", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/1OfHwldC5NfAnzV0uELo-pN8FSU2tm68s", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/1hEZ49KXKrSocK29F7u3_d-HwIHtGSt0j", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/14lrB26m4wzKxBgI7jarjUXFOlVu5eYz9", caption: "Standee" },
  { src: "https://lh3.googleusercontent.com/d/1s_yF_osThEf9W4P-KDZDIrd-ev8zThrZ", caption: "Standee" },
];

const NFC_CARDS: Slide[] = [
 { src: "https://lh3.googleusercontent.com/d/1Dfr-Bs7POm-cUNzq6KgURcoqgHr8LZ1h", caption: "NFC Cards" },
  { src: "https://lh3.googleusercontent.com/d/1UvWD-OJxR14vWw6vV6Qq5HfLSoTuqlgv", caption: "NFC Cards" },
  { src: "https://lh3.googleusercontent.com/d/1WB7aSPY8sf4w2rFYB96WFBHzfpFurrlO", caption: "NFC Cards" },
  { src: "https://lh3.googleusercontent.com/d/1YjtX2iQxeJ3dl0LEdax8NWrvpZrRvg_V", caption: "NFC Cards" },
  { src: "https://lh3.googleusercontent.com/d/1wNyjjtAjt5nR53GKRHdPyCorB2-Zxkbd", caption: "NFC Cards" },
  { src: "https://lh3.googleusercontent.com/d/11X2fJ5E_dNO5Gk8UzuonhLV-LsTYLJFT", caption: "NFC Cards" },
];

const ID_CARDS: Slide[] = [
  { src: "https://lh3.googleusercontent.com/d/1XX-Wdw2I8qmtIT-4vyQm2nmZ5Khl9eQC", caption: "ID Cards" },
  { src: "https://lh3.googleusercontent.com/d/1gYhD388Z2JUK0MskbJOjELIIi_fGvfJ4", caption: "ID Cards" },
  { src: "https://lh3.googleusercontent.com/d/1ejxhFbIzOF1hMA83bQt4erRzkYmcguOl", caption: "ID Cards" },
];


// const VIDEO = {
//   src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
//   poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
//   caption: "ID Card",
// };

/* -------------------------------------------------------------------------- */
/*  Shared card shell                                                         */
/* -------------------------------------------------------------------------- */

const CARD_W = 300;
const CARD_H = 400;
const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box
      w={CARD_W}
      maw="100%"
      h={CARD_H}
      pos="relative"
      bg="dark.8"
      style={{
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 12px 32px rgba(0,0,0,0.28)",
        isolation: "isolate",
      }}
    >
      {children}

      {/* Title chip – always on top */}
      <Text
        pos="absolute"
        top={14}
        left={14}
        px={12}
        py={5}
        fz={13}
        fw={600}
        c="white"
        style={{
          zIndex: 5,
          borderRadius: 999,
          background: "rgba(0,0,0,0.38)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          letterSpacing: 0.2,
        }}
      >
        {title}
      </Text>
    </Box>
  );
}

/* Dark gradient so white text stays readable on any photo */
const bottomFade: React.CSSProperties = {
  position: "absolute",
  inset: "45% 0 0 0",
  background: "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0))",
  zIndex: 2,
  pointerEvents: "none",
};

/* -------------------------------------------------------------------------- */
/*  Auto-switching image slideshow                                            */
/* -------------------------------------------------------------------------- */

function ImageSlideshow({
  title,
  slides,
  interval = 4500,
}: {
  title: string;
  slides: Slide[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const { hovered, ref } = useHover<HTMLDivElement>();
  const reduceMotion = useReducedMotion();

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length]
  );

  // Auto-advance. Pauses on hover; `index` in deps restarts the timer after manual navigation.
  useEffect(() => {
    if (hovered || slides.length < 2) return;
    const id = setInterval(() => go(1), interval);
    return () => clearInterval(id);
  }, [hovered, go, interval, index, slides.length]);

  // Warm the browser cache so slides never pop in
  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, [slides]);

  const fadeMs = reduceMotion ? 0 : 1100;

  return (
    <Card title={title}>
      <Box ref={ref} pos="absolute" inset={0}>
        {/* Stacked slides: crossfade + slow settle-in zoom on the active one */}
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <Box
              key={s.src}
              component="img"
              src={s.src}
              alt={s.caption}
              draggable={false}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: active ? 1 : 0,
                transform: reduceMotion ? "none" : active ? "scale(1)" : "scale(1.12)",
                // inactive: snap scale back only after the fade-out has finished
                transition: active
                  ? `opacity ${fadeMs}ms ${EASE}, transform ${interval + 1500}ms ${EASE}`
                  : `opacity ${fadeMs}ms ${EASE}, transform 0ms linear ${fadeMs}ms`,
                willChange: "opacity, transform",
              }}
            />
          );
        })}

        <div style={bottomFade} />

        {/* Captions crossfade with the images */}
        {slides.map((s, i) => (
          <Text
            key={s.caption}
            pos="absolute"
            left={16}
            right={16}
            bottom={44}
            c="white"
            fz={20}
            fw={700}
            lh={1.2}
            aria-hidden={i !== index}
            style={{
              zIndex: 3,
              opacity: i === index ? 1 : 0,
              transform: i === index ? "translateY(0)" : "translateY(10px)",
              transition: reduceMotion
                ? "none"
                : `opacity 700ms ${EASE} ${i === index ? 250 : 0}ms, transform 700ms ${EASE} ${i === index ? 250 : 0}ms`,
              textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            {s.caption}
          </Text>
        ))}

        {/* Prev / next – revealed on hover */}
        {(["prev", "next"] as const).map((side) => (
          <UnstyledButton
            key={side}
            onClick={() => go(side === "next" ? 1 : -1)}
            aria-label={side === "next" ? "Next image" : "Previous image"}
            pos="absolute"
            top="50%"
            {...(side === "next" ? { right: 10 } : { left: 10 })}
            w={34}
            h={34}
            c="white"
            fz={20}
            style={{
              zIndex: 4,
              transform: "translateY(-50%)",
              borderRadius: "50%",
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(6px)",
              display: "grid",
              placeItems: "center",
              opacity: hovered ? 1 : 0,
              transition: "opacity 250ms ease",
            }}
          >
            {side === "next" ? "›" : "‹"}
          </UnstyledButton>
        ))}

        {/* Dots – active one stretches into a pill */}
        <Flex pos="absolute" left={0} right={0} bottom={16} gap={6} justify="center" style={{ zIndex: 4 }}>
          {slides.map((s, i) => (
            <UnstyledButton
              key={s.src}
              onClick={() => setIndex(i)}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === index}
              h={6}
              w={i === index ? 22 : 6}
              style={{
                borderRadius: 999,
                background: i === index ? "#fff" : "rgba(255,255,255,0.5)",
                transition: `width 400ms ${EASE}, background 400ms ease`,
              }}
            />
          ))}
        </Flex>
      </Box>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/*  Video card                                                                */
/* -------------------------------------------------------------------------- */

// function VideoCard({ title }: { title: string }) {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const [playing, setPlaying] = useState(false);
//   const [muted, setMuted] = useState(true);
//   const { hovered, ref } = useHover<HTMLDivElement>();

//   const toggle = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     if (v.paused) v.play().catch(() => {});
//     else v.pause();
//   };

//   const toggleMute = () => {
//     const v = videoRef.current;
//     if (!v) return;
//     v.muted = !v.muted;
//     setMuted(v.muted);
//   };

//   return (
//     <Card title={title}>
//       <Box ref={ref} pos="absolute" inset={0}>
//         <video
//           ref={videoRef}
//           src={VIDEO.src}
//           poster={VIDEO.poster}
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           onPlay={() => setPlaying(true)}
//           onPause={() => setPlaying(false)}
//           onClick={toggle}
//           style={{ width: "100%", height: "100%", objectFit: "cover", cursor: "pointer", display: "block" }}
//         />

//         <div style={{ ...bottomFade, opacity: playing && !hovered ? 0 : 1, transition: "opacity 300ms ease" }} />

//         {/* Big play button – only while paused */}
//         <UnstyledButton
//           onClick={toggle}
//           aria-label="Play video"
//           pos="absolute"
//           top="50%"
//           left="50%"
//           w={64}
//           h={64}
//           style={{
//             zIndex: 4,
//             borderRadius: "50%",
//             background: "rgba(255,255,255,0.9)",
//             display: "grid",
//             placeItems: "center",
//             transform: `translate(-50%, -50%) scale(${playing ? 0.7 : 1})`,
//             opacity: playing ? 0 : 1,
//             pointerEvents: playing ? "none" : "auto",
//             transition: `opacity 250ms ease, transform 350ms ${EASE}`,
//             boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
//           }}
//         >
//           <svg width="24" height="24" viewBox="0 0 24 24" fill="#111" style={{ marginLeft: 3 }}>
//             <path d="M8 5v14l11-7z" />
//           </svg>
//         </UnstyledButton>

//         {/* Caption + controls */}
//         <Flex
//           pos="absolute"
//           left={16}
//           right={16}
//           bottom={16}
//           align="center"
//           justify="space-between"
//           style={{
//             zIndex: 4,
//             opacity: playing && !hovered ? 0 : 1,
//             transition: "opacity 300ms ease",
//           }}
//         >
//           <Text c="white" fz={20} fw={700} lh={1.2} style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>
//             {VIDEO.caption}
//           </Text>

//           <Flex gap={8}>
//             <UnstyledButton
//               onClick={toggle}
//               aria-label={playing ? "Pause video" : "Play video"}
//               w={32}
//               h={32}
//               c="white"
//               style={{ borderRadius: "50%", background: "rgba(0,0,0,0.45)", display: "grid", placeItems: "center" }}
//             >
//               <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//                 {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
//               </svg>
//             </UnstyledButton>
//             <UnstyledButton
//               onClick={toggleMute}
//               aria-label={muted ? "Unmute video" : "Mute video"}
//               w={32}
//               h={32}
//               c="white"
//               style={{ borderRadius: "50%", background: "rgba(0,0,0,0.45)", display: "grid", placeItems: "center" }}
//             >
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//                 {muted ? (
//                   <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.2l2.5 2.5V12zM19 12a7 7 0 0 1-.6 2.8l1.5 1.5A9 9 0 0 0 21 12a9 9 0 0 0-7-8.8v2.1A7 7 0 0 1 19 12zM4.3 3 3 4.3 7.7 9H3v6h4l5 5v-6.7l4.3 4.3a8 8 0 0 1-2.3 1.2v2.1a10 10 0 0 0 3.7-1.9l2 2 1.3-1.3L4.3 3zM12 4 9.9 6.1 12 8.2V4z" />
//                 ) : (
//                   <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
//                 )}
//               </svg>
//             </UnstyledButton>
//           </Flex>
//         </Flex>
//       </Box>
//     </Card>
//   );
// }

/* -------------------------------------------------------------------------- */
/*  Layout – same Flex / space-between structure you started with             */
/* -------------------------------------------------------------------------- */

export default function MediaShowcase() {
  return (
    <Flex justify="space-between" wrap="wrap" gap="lg">
      <ImageSlideshow title="Standee" slides={STANDEES} />
      <ImageSlideshow title="NFC Card" slides={NFC_CARDS} interval={5500} />
      <ImageSlideshow title="ID Card" slides={ID_CARDS} interval={5500} />
      {/* <VideoCard title="ID Card" /> */}
    </Flex>
  );
}