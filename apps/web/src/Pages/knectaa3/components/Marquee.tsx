import { useState } from "react";
import { Badge, Box, Button, Modal, Stack, Text, Title } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import type { TranslationStringKeys } from "./MainSections";
import type { TranslationStrings } from "../../../localization";

type MarqueeItem = [string, TranslationStringKeys, TranslationStringKeys];

export function Marquee({
  items,
  strings,
  reverse = false,
  cta, // optional: e.g. { label: strings.freeDemo, onClick: onStart }
}: {
  items: MarqueeItem[];
  strings: TranslationStrings;
  reverse?: boolean;
  cta?: { label: string; onClick: () => void };
}) {
  const doubled = [...items, ...items];
  const [opened, { open, close }] = useDisclosure(false);
  const [active, setActive] = useState<MarqueeItem | null>(null);
  const isMobile = useMediaQuery("(max-width: 48em)");

  const openCard = (item: MarqueeItem) => {
    setActive(item);
    open();
  };

  const [icon, titleKey, descKey] = active ?? ([] as unknown as MarqueeItem);

  return (
    <>
      <div className="marquee-row">
        <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
          {doubled.map((item, i) => {
            const [cardIcon, cardTitleKey, cardDescKey] = item;
            const isClone = i >= items.length; // 2nd copy exists only for the loop
            return (
              <div
                className="milega-card"
                key={`${cardTitleKey}-${i}`}
                role="button"
                tabIndex={isClone ? -1 : 0}
                aria-hidden={isClone}
                aria-haspopup="dialog"
                onClick={() => openCard(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openCard(item);
                  }
                }}
              >
                <div className="milega-brand"><span className="dot" />KNECTAA</div>
                <div className="milega-icon">{cardIcon}</div>
                <h4>{strings[cardTitleKey]}</h4>
                <p>{strings[cardDescKey]}</p>
              </div>
            );
          })}
        </div>
      </div>

      <Modal
        opened={opened}
        onClose={close}
        centered
        size="md"
        padding="xl"
        radius={isMobile ? 0 : "lg"}
        fullScreen={isMobile}
        zIndex={1000}
        title={<Badge variant="light" color="yellow">KNECTAA</Badge>}
        transitionProps={{ transition: isMobile ? "slide-up" : "pop", duration: 250 }}
        overlayProps={{ backgroundOpacity: 0.55, blur: 4 }}
      >
        {active && (
          <Stack align="center" gap="md" ta="center" py="md">
            <Box
              w={88}
              h={88}
              fz={44}
              style={{
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
                background: "rgba(245, 166, 35, 0.15)",
              }}
            >
              {icon}
            </Box>

            <Title order={3}>{strings[titleKey]}</Title>
            <Text c="dimmed" maw={420} lh={1.6}>
              {strings[descKey]}
            </Text>

            {cta && (
              <Button
                fullWidth={isMobile}
                size="md"
                mt="sm"
                onClick={() => {
                  close();
                  cta.onClick();
                }}
              >
                {cta.label}
              </Button>
            )}
          </Stack>
        )}
      </Modal>
    </>
  );
}