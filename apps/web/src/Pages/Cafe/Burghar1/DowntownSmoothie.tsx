import { useCallback, useEffect, useState, type CSSProperties } from "react";
import {
  Anchor,
  Badge,
  Box,
  Button,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  Clock,
  Flame,
  Instagram,
  Leaf,
  Megaphone,
  Phone,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react";
import { Lottie } from "lottie-react";

import "./BurgharLovable.css";
import { useNavigate } from "react-router-dom";

import heroPizza from "../../../assets/burghar/hero-pizza.png";
import woodFire from "../../../assets/burghar/wood-fire.jpg";
import veggies from "../../../assets/burghar/veggies.png";
import shakes from "../../../assets/burghar/shakes.jpg";
import g2 from "../../../assets/burghar/gallery-2.jpg";
import g3 from "../../../assets/burghar/gallery-3.jpg";
import g4 from "../../../assets/burghar/gallery-4.jpg";
import g5 from "../../../assets/burghar/gallery-5.jpg";
import logo from "../../../assets/burghar/logo.png";
import { IconRubberStamp } from "@tabler/icons-react";
import QuickAccess from "../../../components/common/FloatingQuickAccessBtn/QuickAccess.jsx";
import GoogleReviewIcon from "../../../components/common/GoogleReviewIcon";
import { SaveDataDialog } from "../../../components/common/BusinessPage/SaveDataDialog";
import {
  LEAD_CAPTURE_ADMINS,
  LEAD_CAPTURE_WEB_APP_URL,
} from "../../../config/leadCapture";
import congratulationAnimation from "./Congratulation.json";

const weekdayOffers: Record<string, string> = {
  Monday: "Coming Soon",
  Tuesday: "Coming Soon",
  Wednesday: "Coming Soon",
  Thursday: "Coming Soon",
};

const weekendPrizes = ["5%", "10%", "7%", "15%"];

function getIndiaWeekday() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */
interface MenuItem {
  name: string;
  desc: string;
  tag?: string;
  src?: string;
}

const menu: MenuItem[] = [
  {
    name: "GOURMET VEGETABLE PIZZA",
    desc: "Freshly baked multigrain base topped with our in-house pizza sauce, jalapeño, paprika, brocolli, cherry tomatoes",
    tag: "Bestseller",
    src: "https://lh3.googleusercontent.com/d/1dwULd1P-klr1mKFERNM4t-BEC-yCuCfm",
  },
  {
    name: "PANEER MAKHANI PIZZA",
    desc: "Freshly baked multigrain base topped with our in-house makhani sauce, onion, cottage cheese, two types of cheese topped with fresh basil.",
    tag: "Spicy",
    src: "https://lh3.googleusercontent.com/d/1fSeUmpzksvSAZ3oBshn76P1njPdF8HFI",
  },
  {
    name: "PERI PERI PANEER PIZZA",
    desc: "Freshly baked multigrain base topped with our in-house peri peri sauce, onion, bell pepper, cottage cheese, cheese topped with fresh basil.",
    tag: "Bestseller",
    src: "https://lh3.googleusercontent.com/d/1vO_-v5Ngh3pvPJdFaSwDPb8ANDanyQlB",
  },
  {
    name: "Corn & Cheese Overload",
    desc: "Sweet corn, three-cheese blend, oregano — melt-in-mouth crust.",
    tag: "Bestseller",
    src: "https://lh3.googleusercontent.com/d/1fSeUmpzksvSAZ3oBshn76P1njPdF8HFI",
  },
];

interface GalleryItem {
  src: string;
  title: string;
}

const gallery: GalleryItem[] = [
  {
    src: "https://lh3.googleusercontent.com/d/1JcY_xJ3ymbbpZ6N2D0i8Y9sYmDIEdhjQ",
    title: "Shahi Mango Shake",
  },
  { src: g5, title: "Margherita Multigrain" },
  { src: g2, title: "Straight From The Oven" },
  { src: g3, title: "Choco Brownie Blast" },
  { src: g4, title: "Strawberry Smoothie" },
  {
    src: "https://lh3.googleusercontent.com/d/1dwULd1P-klr1mKFERNM4t-BEC-yCuCfm",
    title: "Mango Tropic",
  },
  { src: shakes, title: "Shake Lineup" },
  { src: heroPizza, title: "Fully Loaded" },
];

/* -------------------------------------------------------------------------- */
/* Sub-components                                                             */
/* -------------------------------------------------------------------------- */
function Embers() {
  const embers = Array.from({ length: 18 });
  return (
    <Box
      pos="absolute"
      inset={0}
      style={{ pointerEvents: "none", overflow: "hidden" }}
    >
      {embers.map((_, i) => {
        const left = (i * 53) % 100;
        const delay = (i * 0.4) % 6;
        const dx = ((i % 5) - 2) * 30;
        const size = 4 + (i % 4) * 2;
        return (
          <Box
            key={i}
            className="ember-particle anim-ember-rise"
            pos="absolute"
            bottom={0}
            w={size}
            h={size}
            bdrs="50%"
            left={`${left}%`}
            style={{
              animationDelay: `${delay}s`,
              ["--dx" as string]: `${dx}px`,
            }}
          />
        );
      })}
    </Box>
  );
}

function Hero() {
  return (
    <Box
      component="section"
      pos="relative"
      mih="100vh"
      style={{ overflow: "hidden" }}
    >
      <Box pos="absolute" inset={0}>
        <Box
          component="img"
          src={woodFire}
          alt=""
          pos="absolute"
          inset={0}
          w="100%"
          h="100%"
          opacity={0.4}
          style={{ objectFit: "cover" }}
        />
        <Box
          pos="absolute"
          inset={0}
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in oklch, var(--ds-background) 60%, transparent) 0%, color-mix(in oklch, var(--ds-background) 40%, transparent) 40%, var(--ds-background) 100%)",
          }}
        />
      </Box>
      <Embers />

      <Group
        justify="space-between"
        pos="relative"
        style={{ zIndex: 20 }}
        p="lg"
        wrap="nowrap"
      >
        <Group gap={8}>
          <Box w={28} h={28} pos="relative">
            <Box
              component="img"
              src={logo}
              w={"100%"}
              alt="Downtown Smoothie Logo"
            />
          </Box>
          <Text fz="xl" lts="0.15em">
            DOWNTOWN SMOOTHIE
          </Text>
        </Group>
        <Group gap={32} visibleFrom="md">
          <Anchor
            href="#menu"
            className="nav-link"
            size="sm"
            fw={500}
            tt="uppercase"
            lts="0.15em"
          >
            Menu
          </Anchor>
          <Anchor
            href="#gallery"
            className="nav-link"
            size="sm"
            fw={500}
            tt="uppercase"
            lts="0.15em"
          >
            Gallery
          </Anchor>
          <Anchor
            href="#visit"
            className="nav-link"
            size="sm"
            fw={500}
            tt="uppercase"
            lts="0.15em"
          >
            Visit
          </Anchor>
        </Group>
      </Group>

      <SimpleGrid
        cols={{ base: 1, md: 2 }}
        pos="relative"
        style={{ zIndex: 10, maxWidth: "80rem" }}
        mx="auto"
        px="lg"
        pt={{ base: 32, md: 64 }}
        pb={80}
      >
        <Stack
          className="anim-fade-in-up"
          gap="md"
          pos={"relative"}
          style={{ zIndex: 10 }}
        >
          <Badge
            variant="outline"
            radius="xl"
            size="lg"
            color="var(--ds-basil)"
            leftSection={<Leaf size={12} />}
            style={{
              width: "fit-content",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
            }}
          >
            100% Pure Vegetarian
          </Badge>
          <Text component="span" fz="3rem" fw={700} ta={"left"} lh={"2.5rem"}>
            THE NO GUILT
            <br /> <span className="gradient-text">MULTIGRAIN</span> <br />{" "}
            PIZZA &amp; SHAKES
          </Text>

          <Text size="lg" c="dimmed" maw={420}>
            Hand-crafted multigrain crusts, loaded with exotic vegetables and{" "}
            <Text component="span" fw={600} c="var(--ds-flame)">
              extra cheese hidden beneath
            </Text>{" "}
            <Text component="span" fw={700} size="xl">
              — Gluten free Pizza.
            </Text>
          </Text>

          {/* <Group gap="md" mt="sm">
            <Button
              component="a"
              href="#menu"
              size="lg"
              radius="xl"
              c="white"
              fw={700}
              tt="uppercase"
              bg="var(--ds-gradient-fire)"
            >
              See The Menu
            </Button>
            <Button
              component="a"
              href="https://www.instagram.com/downtownsmoothey?igsh=NXlueHI1Z2t5cjhx"
              size="lg"
              radius="xl"
              c="white"
              fw={700}
              tt="uppercase"
              bg="linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)"
            >
              Instagram
            </Button>
            <Button
              component="a"
              href="https://maps.app.goo.gl/BMbJj4QL569pKnzQ6"
              size="lg"
              radius="xl"
              c="white"
              fw={700}
              tt="uppercase"
              bg="linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853)"
            >
              Rate Us On Google
            </Button>
            <Button
              component="a"
              href="https://wa.me/918793370701?text=Hello%20I%20want%20to%20place%20an%20order"
              size="lg"
              radius="xl"
              c="white"
              fw={700}
              tt="uppercase"
              bg="var(--ds-gradient-fire)"
              target="_blank"
            >
              Order Now
            </Button>
          </Group> */}
        </Stack>

        <Box
          className="anim-spin-slow"
          pos="absolute"
          top={"330px"}
          left={"65px"}
          opacity={0.8}
        >
          <Box className="anim-float-slow" pos="relative">
            <Box
              component="img"
              src={heroPizza}
              alt="Loaded multigrain pizza"
              w={{ base: 340, md: 520 }}
              h={{ base: 340, md: 520 }}
              pos="relative"
              style={{
                zIndex: 10,
                filter: "drop-shadow(0 25px 25px rgb(0 0 0 / 0.35))",
              }}
            />
          </Box>
        </Box>

        <Box
          pos="absolute"
          inset={0}
          visibleFrom="md"
          display="flex"
          style={{
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <Box
              key={deg}
              pos="absolute"
              className={i % 2 === 0 ? "anim-veg-orbit-1" : "anim-veg-orbit-2"}
              style={{ animationDelay: `${-i * 3}s` }}
            >
              <Box
                component="img"
                src={veggies}
                alt=""
                className="veggie-clip"
                w={64}
                h={64}
                bdrs="50%"
                style={{
                  objectFit: "cover",
                  boxShadow: "var(--ds-shadow-glow)",
                }}
              />
            </Box>
          ))}
        </Box>
      </SimpleGrid>

      <Box
        pos="relative"
        style={{ zIndex: 10, overflow: "hidden", backdropFilter: "blur(8px)" }}
        py="xs"
        bg="oklch(0.12 0.02 40 / 0.6)"
        bd="1px solid color-mix(in oklch, var(--ds-ember) 30%, transparent)"
      >
        <Group
          className="marquee-track"
          gap={48}
          wrap="nowrap"
          c="var(--ds-ember)"
          style={{ whiteSpace: "nowrap" }}
          fz="xl"
          tt="uppercase"
          lts="0.15em"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <Group key={i} gap={48} wrap="nowrap">
              <Text fz="inherit">
                🔥 Glutten Free • 🌾 Multigrain • 🧀 Extra Cheese Beneath • 🥬
                Exotic Veggies • 🥤 Thick Shakes •
              </Text>
            </Group>
          ))}
        </Group>
      </Box>
    </Box>
  );
}

function Social() {
  const navigate = useNavigate();
  return (
    <Box
      component="section"
      py={40}
      pos="relative"
      style={{ overflow: "hidden" }}
    >
      <Container size="lg" ta="center">
        <Title order={2} size="h1">
          JOIN THE{" "}
          <Text component="span" fz="inherit" className="gradient-text">
            FIRE
          </Text>
        </Title>
        <Text c="dimmed" mt="xs">
          Follow us for daily specials &amp; tag us in your pizza moments.
        </Text>

        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mt={40}>
          <Anchor
            onClick={() => navigate("/downtown-smoothie/lp")}
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
            underline="never"
            pos="relative"
            p="lg"
            bdrs="lg"
            ta={"left"}
            bg="linear-gradient(45deg, rgba(254,218,117,0.6), rgba(250,126,30,0.6), rgba(214,41,118,0.6), rgba(150,47,191,0.6), rgba(79,91,213,0.6))"
            bd="1px solid var(--ds-border)"
            style={{ overflow: "hidden", display: "block" }}
          >
            <IconRubberStamp
              color="var(--ds-cheese)"
              size={40}
              style={{ marginBottom: 12 }}
            />
            <Title order={3} size="h2" c={"white"}>
              LOYALITY PROGRAM
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              Collect 9 stamps & get 10th order free
            </Text>
            <Text mt="md" fw={600} tt="uppercase" c="white" lts="0.15em">
              Join Now →
            </Text>
          </Anchor>
          <Anchor
            href="https://www.instagram.com/downtownsmoothey?igsh=NXlueHI1Z2t5cjhx"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
            underline="never"
            pos="relative"
            p="lg"
            bdrs="lg"
            ta={"left"}
            bg="linear-gradient(45deg, rgba(254,218,117,0.6), rgba(250,126,30,0.6), rgba(214,41,118,0.6), rgba(150,47,191,0.6), rgba(79,91,213,0.6))"
            bd="1px solid var(--ds-border)"
            style={{ overflow: "hidden", display: "block" }}
          >
            <Instagram
              color="var(--ds-ember)"
              size={40}
              style={{ marginBottom: 12 }}
            />
            <Title order={3} size="h2" c={"white"}>
              FOLLOW ON INSTAGRAM
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              @downtownsmoothie — behind the oven, daily.
            </Text>
            <Text mt="md" fw={600} tt="uppercase" c="white" lts="0.15em">
              Follow →
            </Text>
          </Anchor>

          <Anchor
            href="https://maps.app.goo.gl/BMbJj4QL569pKnzQ6"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
            underline="never"
            pos="relative"
            p="lg"
            bdrs="lg"
            ta={"left"}
            bg="linear-gradient(90deg, rgba(66,133,244,0.6), rgba(234,67,53,0.6), rgba(251,188,5,0.6), rgba(52,168,83,0.6))"
            bd="1px solid var(--ds-border)"
            style={{ overflow: "hidden", display: "block" }}
          >
            <Group gap={4} mb={12}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  color="var(--ds-cheese)"
                  fill="var(--ds-cheese)"
                  size={28}
                />
              ))}
            </Group>
            <Title order={3} size="h2" c={"white"}>
              LEAVE A GOOGLE REVIEW
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              Loved your pizza? Tell the world in one click.
            </Text>
            <Text mt="md" fw={600} tt="uppercase" c="white" lts="0.15em">
              Review Us →
            </Text>
          </Anchor>
        </SimpleGrid>
      </Container>
    </Box>
  );
}

function Menu() {
  const [weekday, setWeekday] = useState(getIndiaWeekday);
  const isWeekend =
    weekday === "Friday" || weekday === "Saturday" || weekday === "Sunday";

  useEffect(() => {
    const weekdayTimer = window.setInterval(
      () => setWeekday(getIndiaWeekday()),
      60_000,
    );
    return () => window.clearInterval(weekdayTimer);
  }, []);

  return (
    <Box component="section" id="menu" py={40} pos="relative">
      <Container size="xl">
        <Stack align="center" gap={4} mb={56} ta="center">
          <Text size="sm" tt="uppercase" c="var(--ds-ember)" lts="0.4em">
            The Menu
          </Text>
          <Title order={2} size="h1">
            PIZZA{" "}
            <Text component="span" fz="inherit" className="gradient-text">
              &amp;
            </Text>{" "}
            SHAKES
          </Title>
          {/* <Box
            pos="relative"
            w="100%"
            className="weekday-offer-bar"
            py={20}
            bg="#ffffff"
            bd="1px solid color-mix(in oklch, var(--ds-ember) 35%, transparent)"
            bdrs="md"
            style={{
              zIndex: 10,
              overflow: "hidden",
              backdropFilter: "blur(8px)",
              boxShadow: "0 10px 30px rgba(174, 69, 48, 0.14)",
            }}
          >
            {isWeekend ? (
              <WeekendOfferWheel />
            ) : (
              <Group
                justify="center"
                gap={16}
                wrap="wrap"
                c="var(--ds-ember)"
                fz="xxl"
                tt="uppercase"
                lts="0.15em"
              >
                <Sparkles className="weekday-offer-icon" size={28} aria-hidden="true" />
                <Text fz="inherit" fw={900} c="#2b1a14">
                  {weekday}
                </Text>
                <Text fz="inherit" fw={800} c="#AE4530">
                  Offer: {weekdayOffers[weekday]}
                </Text>
                <Sparkles className="weekday-offer-icon weekday-offer-icon-right" size={28} aria-hidden="true" />
              </Group>
            )}
          </Box> */}

          {isWeekend ? (
            <WeekendOfferWheel />
          ) : (
            <Box
              w="100%"
              pos="relative"
              className="flash-offer-card"
              p={20}
              style={{
                overflow: "hidden",
                borderRadius: 16,
                background: "linear-gradient(135deg, #fff 0%, #fff5ef 100%)",
                border: "2px solid #efb09d",
                boxShadow: "0 10px 30px rgba(174,69,48,0.16)",
              }}
            >
              {/* Decorative background shapes */}
              <Box className="flash-bg-shape flash-bg-one" />
              <Box className="flash-bg-shape flash-bg-two" />

              {/* Flash Sale sticker */}
              <Box className="flash-sale-sticker">
                <Zap size={24} fill="#ffe52e" color="#ffe52e" />
                <Text fw={1000} size="sm" c="white" ta="center">
                  FLASH
                  <br />
                  SALE!
                </Text>
              </Box>

              {/* Top section */}
              <Group justify="center" gap={12} mb={8}>
                <Megaphone
                  size={34}
                  color="#AE251F"
                  className="megaphone-animate"
                />
                <Text
                  fw={1000}
                  size="sm"
                  c="#AE251F"
                  tt="uppercase"
                  style={{ letterSpacing: "0.2em" }}
                >
                  Special Deal Alert!
                </Text>
                <Sparkles
                  size={24}
                  color="#F5A623"
                  className="sparkle-animate"
                />
              </Group>

              {/* Weekday */}
              <Text
                ta="center"
                fw={1000}
                tt="uppercase"
                className="flash-weekday"
                style={{
                  fontSize: "clamp(25px, 5vw, 38px)",
                  color: "#321b19",
                  letterSpacing: "0.08em",
                  lineHeight: 1.2,
                }}
              >
                {weekday}
              </Text>

              {/* Main offer */}
              <Box className="flash-main-offer">
                <Text
                  ta="center"
                  fw={1000}
                  tt="uppercase"
                  style={{
                    fontSize: "clamp(28px, 6vw, 48px)",
                    lineHeight: 1.15,
                    color: "#fff",
                    textShadow: "2px 4px 0 #8e211c",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {weekdayOffers[weekday]}
                </Text>
              </Box>

              {/* Bottom offer label */}
              <Group justify="center" gap={8} mt={14}>
                <Flame size={19} color="#E94B25" />
                <Text
                  fw={900}
                  size="sm"
                  tt="uppercase"
                  c="#AE4530"
                  style={{ letterSpacing: "0.13em" }}
                >
                  Limited Time Offer
                </Text>
                <Flame size={19} color="#E94B25" />
              </Group>

              {/* Floating decorative icons */}
              <Zap size={25} color="#F4B52B" className="floating-zap" />
              <Sparkles
                size={20}
                color="#E77A45"
                className="floating-sparkle"
              />
            </Box>
          )}
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 2, lg: 4 }} spacing="lg">
          {menu.map((item) => (
            <Box
              key={item.name}
              className="menu-card"
              pos="relative"
              p="lg"
              bdrs="lg"
              bg="var(--ds-card)"
              bd="1px solid var(--ds-border)"
              style={{ overflow: "hidden" }}
            >
              {item.src && (
                <Box
                  component="img"
                  src={item.src}
                  alt=""
                  pos="absolute"
                  inset={0}
                  w="100%"
                  h="100%"
                  opacity={0.3}
                  style={{ objectFit: "cover", zIndex: 0 }}
                />
              )}
              <Box pos="relative" style={{ zIndex: 1 }}>
                {item.tag && (
                  <Badge
                    pos="absolute"
                    right={16}
                    top={16}
                    color="var(--ds-ember)"
                    variant="light"
                    size="xs"
                  >
                    {item.tag}
                  </Badge>
                )}
                <Flame
                  color="var(--ds-ember)"
                  size={24}
                  style={{ marginBottom: 12 }}
                />
                <Title order={3} size="h3">
                  {item.name}
                </Title>
                <Text size="sm" c="dimmed" mt={8}>
                  {item.desc}
                </Text>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}

function WeekendOfferWheel() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [prize, setPrize] = useState<string | null>(null);
  const [hasSpun, setHasSpun] = useState(false);
  const [playCongratulation, setPlayCongratulation] = useState(true);
  const [openSaveData, setOpenSaveData] = useState(false);

  const spinWheel = () => {
    if (isSpinning) return;

    const prizeIndex = Math.floor(Math.random() * weekendPrizes.length);
    const prizeAngle = prizeIndex * 90 + 45;
    const finalOffset = (360 - prizeAngle) % 360;
    const currentRotation = rotation % 360;
    const alignment = (finalOffset - currentRotation + 360) % 360;
    const nextRotation = rotation + 5 * 360 + alignment;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setPrize(weekendPrizes[prizeIndex]);
    setPlayCongratulation(!prefersReducedMotion);
    if (prefersReducedMotion) {
      setRotation(rotation + alignment);
      setHasSpun(true);
      return;
    }

    setIsSpinning(true);
    setHasSpun(false);
    setRotation(nextRotation);
  };

  return (
    <div className="weekend-offer">
      <SaveDataDialog
        appsScriptUrl={LEAD_CAPTURE_WEB_APP_URL}
        adminKey={LEAD_CAPTURE_ADMINS.DowntownSmoothie.adminKey}
        businessName={LEAD_CAPTURE_ADMINS.DowntownSmoothie.businessName}
        open={openSaveData}
        onClose={() => setOpenSaveData(false)}
        title="Save your details to claim your offer"
        submitLabel="Save & Claim Offer"
        successHeading="Offer claimed!"
        successBody={`Show this confirmation to staff to redeem your ${prize ?? "discount"} offer.`}
      />
      <div className="weekend-wheel-wrap">
        <span className="weekend-wheel-pointer" aria-hidden="true" />
        <div
          className={`weekend-wheel${isSpinning ? " is-spinning" : ""}`}
          style={{ transform: `rotate(${rotation}deg)` }}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === "transform"
            ) {
              setIsSpinning(false);
              setHasSpun(true);
            }
          }}
          aria-label="Prize wheel with 5, 10, 7, and 15 percent discounts"
          role="img"
        >
          {weekendPrizes.map((offer, index) => (
            <span
              className="weekend-wheel-label"
              key={offer}
              style={
                {
                  "--wheel-angle": `${index * 90 + 45}deg`,
                } as CSSProperties
              }
            >
              {offer}
            </span>
          ))}
        </div>
        <div className="weekend-wheel-center" aria-hidden="true">
          DS
        </div>
      </div>
      <div className="weekend-offer-copy">
        <Text size="xs" tt="uppercase" c="var(--ds-cheese)" lts="0.2em">
          Friday–Sunday special
        </Text>
        <Text fw={700} fz="xl">
          Spin to win a discount!
        </Text>
        <Button
          className="weekend-spin-button"
          onClick={spinWheel}
          disabled={isSpinning}
          aria-label={
            isSpinning ? "Spinning prize wheel" : "Spin the prize wheel"
          }
        >
          {isSpinning ? "Spinning..." : hasSpun ? "Spin Again" : "Spin Now"}
        </Button>
        {hasSpun && prize ? (
          <>
            <div className="weekend-prize-message" aria-live="polite">
              {`Congratulations! You won ${prize} off!`}
            </div>
            <Button
              className="weekend-spin-button"
              onClick={() => setOpenSaveData(true)}
            >
              Save Your Details to Claim
            </Button>
          </>
        ) : (
          <div className="weekend-prize-message" aria-live="polite">
            Try your luck and win 5%, 7%, 10% or 15% off.
          </div>
        )}
      </div>
      {hasSpun && prize && (
        <Lottie
          src={congratulationAnimation}
          loop={5}
          autoplay={playCongratulation}
          className="weekend-congratulation-animation"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function Gallery() {
  return (
    <Box component="section" id="gallery" py={40} pos="relative">
      <Container size="xl">
        <Stack align="center" gap={4} mb={56} ta="center">
          <Text size="sm" tt="uppercase" c="var(--ds-cheese)" lts="0.4em">
            Digital Gallery
          </Text>
          <Title order={2} size="h1">
            MORE{" "}
            <Text component="span" fz="inherit" className="gradient-text">
              DELICIOUS
            </Text>{" "}
            MOMENTS
          </Title>
        </Stack>

        <SimpleGrid cols={2} style={{ gridAutoRows: 220 }} spacing="md">
          {gallery.map((g, i) => (
            <Box
              key={i}
              className="gallery-tile"
              pos="relative"
              bdrs="lg"
              bd="1px solid var(--ds-border)"
              style={{
                overflow: "hidden",
                gridRow: i === 0 || i === 4 ? "span 2" : undefined,
              }}
            >
              <Box
                component="img"
                src={g.src}
                alt={g.title}
                loading="lazy"
                w="100%"
                h="100%"
                style={{ objectFit: "cover" }}
              />
              <Box
                pos="absolute"
                inset={0}
                opacity={0.7}
                style={{
                  background:
                    "linear-gradient(to top, black, rgb(0 0 0 / 0.3), transparent)",
                }}
              />
              <Box pos="absolute" bottom={16} left={16} right={16}>
                <Text fz="xl" lts="0.1em">
                  {g.title.toUpperCase()}
                </Text>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}

function Visit() {
  return (
    <Box component="section" id="visit" py={40} pos="relative">
      <Container size="lg">
        <Box
          className="wood-texture"
          pos="relative"
          p="xl"
          bdrs="xl"
          bd="1px solid color-mix(in oklch, var(--ds-ember) 30%, transparent)"
          style={{ overflow: "hidden", boxShadow: "var(--ds-shadow-ember)" }}
        >
          <Box
            pos="absolute"
            right={-80}
            top={-80}
            w={240}
            h={240}
            bdrs="50%"
            bg="var(--ds-gradient-ember)"
            style={{ filter: "blur(48px)" }}
          />
          <SimpleGrid cols={{ base: 1, md: 3 }} spacing={40} pos="relative">
            <Anchor
              href="https://share.google/Yewd2V5h1JtBYTbJR"
              target="_blank"
              rel="noopener noreferrer"
              underline="never"
              c="inherit"
              aria-label="Open Downtown Smoothie in Google Maps"
              style={{ display: "block", width: "100%", textAlign: "center" }}
            >
              <GoogleReviewIcon size={32} style={{ marginBottom: 12 }} />
              <Title order={3} size="h2">
                FIND US
              </Title>
              <Text c="dimmed" mt={8}>
                Downtown Smoothie
                <br />
                Walker Rd, Badkas Chowk, Mahal, <br /> Nagpur, Maharashtra
                440032
              </Text>
            </Anchor>
            <div>
              <Clock
                color="var(--ds-ember)"
                size={32}
                style={{ marginBottom: 12 }}
              />
              <Title order={3} size="h2">
                HOURS
              </Title>
              <Text c="dimmed" mt={8}>
                Mon – Sun
                <br />
                01:00 PM – 11:59 PM
              </Text>
            </div>
            <Anchor
              href="https://wa.me/918793370701?text=Hello%20I%20want%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              underline="never"
              c="inherit"
              aria-label="Message Downtown Smoothie on WhatsApp"
              style={{ display: "block", width: "fit-content" }}
            >
              <Phone
                color="var(--ds-ember)"
                size={32}
                style={{ marginBottom: 12 }}
              />
              <Title order={3} size="h2">
                ORDER
              </Title>
              <Text c="dimmed" mt={8}>
                Message us to reserve or order pickup
                <br />
                +91 8793370701
              </Text>
            </Anchor>
          </SimpleGrid>
        </Box>
      </Container>
    </Box>
  );
}

function Footer() {
  return (
    <Box
      component="footer"
      py={40}
      bd="1px solid var(--ds-border)"
      style={{ borderLeft: "none", borderRight: "none", borderBottom: "none" }}
    >
      <Container size="xl">
        <Group justify="space-between">
          <Group gap={8}>
            <Flame
              className="anim-flame-flicker"
              color="var(--ds-ember)"
              size={20}
            />
            <Text lts="0.15em">DOWNTOWN SMOOTHIE</Text>
          </Group>
          <Text size="xs" tt="uppercase" c="dimmed" lts="0.15em">
            Wood-Fired · Pure Vegetarian · Made with 🔥
          </Text>
        </Group>
      </Container>
    </Box>
  );
}

type MenuCategory = "all" | "bestseller" | "spicy";

const menuCategories: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All Menu" },
  { id: "bestseller", label: "Bestsellers" },
  { id: "spicy", label: "Spicy" },
];

function MenuDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");
  const visibleItems = menu.filter(
    (item) =>
      activeCategory === "all" || item.tag?.toLowerCase() === activeCategory,
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <button
        type="button"
        className={`ds-menu-overlay${isOpen ? " is-open" : ""}`}
        aria-label="Close menu"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      />
      <aside
        className={`ds-menu-drawer${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ds-menu-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <header className="ds-menu-header">
          <div>
            <Text size="xs" tt="uppercase" c="var(--ds-ember)" lts="0.2em">
              Downtown Smoothie
            </Text>
            <Title id="ds-menu-title" order={2} size="h2">
              Our Menu
            </Title>
          </div>
          <button
            type="button"
            className="ds-menu-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </header>

        <div className="ds-menu-legend">
          <Leaf size={15} aria-hidden="true" />
          <span>100% vegetarian</span>
          <span aria-hidden="true">·</span>
          <span>Freshly made to order</span>
        </div>

        <div className="ds-menu-tabs" role="tablist" aria-label="Menu category">
          {menuCategories.map(({ id, label }) => (
            <button
              key={id}
              id={`ds-menu-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeCategory === id}
              aria-controls="ds-menu-panel"
              className="ds-menu-tab"
              onClick={() => setActiveCategory(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          id="ds-menu-panel"
          className="ds-menu-body"
          role="tabpanel"
          aria-labelledby={`ds-menu-tab-${activeCategory}`}
        >
          <p className="ds-menu-note">
            Multigrain pizzas with generous toppings and extra cheese.
          </p>
          {visibleItems.map((item) => (
            <article className="ds-menu-item" key={item.name}>
              <span className="ds-menu-dot" aria-hidden="true" />
              <div className="ds-menu-item-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
              {item.tag && (
                <Badge
                  color={item.tag === "Spicy" ? "orange" : "yellow"}
                  variant="light"
                  size="sm"
                >
                  {item.tag}
                </Badge>
              )}
            </article>
          ))}
        </div>
      </aside>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */
export function DowntownSmoothie() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <Box component="main" className="burghar-page">
      <Hero />
      <Social />
      <Menu />
      <Gallery />
      <Visit />
      <Footer />

      <MenuDrawer isOpen={isMenuOpen} onClose={closeMenu} />

      <QuickAccess
        whatsapp="918793370701"
        phone="+918793370701"
        instagram="https://www.instagram.com/downtownsmoothey?igsh=NXlueHI1Z2t5cjhx"
        onMenuClick={() => setIsMenuOpen(true)}
        mainColor="#AE4530"
        mainGradient="var(--ds-gradient-fire)"
        mainActiveColor="#241F1A"
      />
    </Box>
  );
}

export default DowntownSmoothie;
