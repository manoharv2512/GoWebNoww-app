import { useEffect, useState, type CSSProperties } from "react";
import { Box, Flex, Stack, Text } from "@mantine/core";
import { useMediaQuery, useReducedMotion } from "@mantine/hooks";
import type { TranslationStringKeys } from "./MainSections";
import type { TranslationStrings } from "../../../localization";

type StepIcon = React.ElementType;
type JourneyStep = [StepIcon, TranslationStringKeys];

/* Timing (ms) */
const TRAVEL_MS = 900;  // dot travelling between two nodes
const DWELL_MS = 450;   // pause on each node before moving on
const HOLD_MS = 1800;   // pause after the last node
const REWIND_MS = 600;  // line rewinding to the start

const MARIGOLD = "var(--marigold, #F5A623)";
const INDIGO = "var(--indigo, #1B2A5C)";
const LINE = "var(--line, rgba(27, 42, 92, 0.15))";

export function JourneyFlow({
  steps,
  strings,
  animate,
}: {
  steps: JourneyStep[];
  strings: TranslationStrings;
  animate: boolean; // your animateJourney flag
}) {
  const n = steps.length;
  const isMobile = useMediaQuery("(max-width: 640px)", false, {
    getInitialValueInEffect: false,
  });
  const reduceMotion = useReducedMotion();

  const [head, setHead] = useState(0);        // where the dot is (node index)
  const [reached, setReached] = useState(-1); // last node that lit up
  const [rewinding, setRewinding] = useState(false);

  useEffect(() => {
    if (!animate) {
      setHead(0);
      setReached(-1);
      return;
    }
    if (reduceMotion) {
      setHead(n - 1);
      setReached(n - 1);
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    const visit = (i: number) => {
      setReached(i);

      if (i === n - 1) {
        timer = setTimeout(() => {
          setRewinding(true);
          setHead(0);
          setReached(-1);
          timer = setTimeout(() => {
            setRewinding(false);
            visit(0);
          }, REWIND_MS + 150);
        }, HOLD_MS);
        return;
      }

      timer = setTimeout(() => {
        setHead(i + 1); // dot starts travelling to the next node
        timer = setTimeout(() => visit(i + 1), TRAVEL_MS);
      }, DWELL_MS);
    };

    timer = setTimeout(() => visit(0), 300);
    return () => clearTimeout(timer);
  }, [animate, n, reduceMotion]);

  /* ---------- sizes & geometry ---------- */
  const ICON = isMobile ? 56 : 68;
  const ROW = 84; // mobile row height (keeps nodes evenly spaced)
  const progress = n > 1 ? (head / (n - 1)) * 100 : 0;

  const move = `${rewinding ? REWIND_MS : TRAVEL_MS}ms ${rewinding ? "ease-in-out" : "linear"}`;
  const sizeProp = isMobile ? "height" : "width";
  const posProp = isMobile ? "top" : "left";

  // Track runs from the centre of the first node to the centre of the last
  const track: CSSProperties = isMobile
    ? { position: "absolute", top: ROW / 2, bottom: ROW / 2, left: ICON / 2 - 1, width: 2 }
    : {
        position: "absolute",
        top: ICON / 2 - 1,
        left: `calc(100% / ${n * 2})`,
        right: `calc(100% / ${n * 2})`,
        height: 2,
      };

  const Root = isMobile ? Stack : Flex;
  const rootProps = isMobile
    ? { gap: 0 }
    : { justify: "space-between", align: "flex-start" };

  return (
    <Root
      {...rootProps}
      pos="relative"
      mb={54}
      role="list"
    >
      <style>{`
        @keyframes journeyRing {
          0%   { transform: scale(0.9); opacity: 0.9; }
          100% { transform: scale(1.45); opacity: 0; }
        }
        @keyframes journeyDot {
          0%, 100% { box-shadow: 0 0 0 0 rgba(245,166,35,0.55), 0 0 14px 3px rgba(245,166,35,0.6); }
          50%      { box-shadow: 0 0 0 9px rgba(245,166,35,0), 0 0 22px 6px rgba(245,166,35,0.85); }
        }
        @media (prefers-reduced-motion: reduce) {
          .journey-anim { animation: none !important; }
        }
      `}</style>

      {/* Track + progress fill + travelling dot */}
      <Box aria-hidden style={{ ...track, background: LINE, borderRadius: 2, zIndex: 0 }}>
        <Box
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            ...(isMobile ? { width: "100%" } : { height: "100%" }),
            [sizeProp]: `${progress}%`,
            background: MARIGOLD,
            borderRadius: 2,
            boxShadow: "0 0 10px rgba(245,166,35,0.55)",
            transition: `${sizeProp} ${move}`,
          }}
        />
        <Box
          className="journey-anim"
          style={{
            position: "absolute",
            ...(isMobile ? { left: "50%" } : { top: "50%" }),
            [posProp]: `${progress}%`,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: MARIGOLD,
            border: "3px solid #fff",
            transform: "translate(-50%, -50%)",
            opacity: animate ? 1 : 0,
            animation: "journeyDot 1.6s ease-in-out infinite",
            transition: `${posProp} ${move}, opacity 0.4s ease`,
          }}
        />
      </Box>

      {/* Nodes */}
      {steps.map(([Icon, labelKey], i) => {
        const lit = i <= reached;
        const current = i === reached;

        return (
          <Flex
            key={labelKey}
            role="listitem"
            direction={isMobile ? "row" : "column"}
            align="center"
            gap={isMobile ? 16 : 10}
            h={isMobile ? ROW : undefined}
            style={{
              position: "relative",
              zIndex: 2,
              ...(isMobile ? {} : { flex: "1 1 0", minWidth: 0 }),
            }}
          >
            <Box pos="relative" w={ICON} h={ICON} style={{ flexShrink: 0 }}>
              {/* pulse ring on the node the dot just reached */}
              {current && (
                <Box
                  key={`ring-${i}`}
                  aria-hidden
                  className="journey-anim"
                  style={{
                    position: "absolute",
                    inset: -4,
                    borderRadius: "50%",
                    border: `2px solid ${MARIGOLD}`,
                    pointerEvents: "none",
                    animation: "journeyRing 1.4s ease-out infinite",
                  }}
                />
              )}

              <Box
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  color: INDIGO,
                  background: lit ? "#FFF4DC" : "#fff",
                  border: `2px solid ${lit ? MARIGOLD : INDIGO}`,
                  boxShadow: lit
                    ? "0 0 0 5px rgba(245,166,35,0.18), 0 10px 26px rgba(245,166,35,0.35)"
                    : "var(--shadow, 0 10px 26px rgba(27,42,92,0.12))",
                  transform: current ? "scale(1.1)" : "scale(1)",
                  transition:
                    "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                <Icon size={isMobile ? 24 : 28} stroke={1.8} />
              </Box>
            </Box>

            <Text
              fz={isMobile ? "0.9rem" : "0.8rem"}
              fw={600}
              ta={isMobile ? "left" : "center"}
              maw={isMobile ? undefined : 96}
              style={{
                opacity: lit ? 1 : 0.55,
                transition: "opacity 0.4s ease",
              }}
            >
              {strings[labelKey]}
            </Text>
          </Flex>
        );
      })}
    </Root>
  );
}