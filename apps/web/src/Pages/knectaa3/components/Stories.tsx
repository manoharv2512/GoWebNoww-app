import type { StoryItemDto } from "@gowebnow/shared";
import {
  IconChevronLeft,
  IconChevronRight,
  IconPlayCard,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../../../localization";

const defaultStories: StoryItemDto[] = [
  {
    owner: "Sunita Devi",
    business: "Sunita Chaat Corner",
    duration: "0:32",
    gradient: "linear-gradient(160deg,#0F1D35,#C1272D)",
  },
  {
    owner: "Farhan Sheikh",
    business: "Sheikh Kirana Store",
    duration: "0:41",
    gradient: "linear-gradient(160deg,#182B4D,#F5A623)",
  },
  {
    owner: "Priya Deshmukh",
    business: "Glow Salon",
    duration: "0:38",
    gradient: "linear-gradient(160deg,#C1272D,#0F1D35)",
  },
  {
    owner: "Ananya Kapoor",
    business: "Ananya Boutique",
    duration: "0:29",
    gradient: "linear-gradient(160deg,#2E4571,#FFC85C)",
  },
  {
    owner: "Vikram Mehta",
    business: "The Copper Bowl",
    duration: "0:47",
    gradient: "linear-gradient(160deg,#0F1D35,#2E4571)",
  },
  {
    owner: "Meera Nair",
    business: "Serene Spa & Wellness",
    duration: "0:35",
    gradient: "linear-gradient(160deg,#F5A623,#C1272D)",
  },
];

function VideoThumb({
  story,
}: {
  story: StoryItemDto;
}) {
  return (
    <div
      className="video-thumb"
      style={{
        background: story.gradient,
      }}
    >
      <span className="video-duration">
        {story.duration}
      </span>

      <button
        className="play-btn"
        onClick={(e) => {
          e.stopPropagation();
          alert(
            "🎥 Sample clip — real customer videos coming soon"
          );
        }}
        aria-label="Play"
      >
        <IconPlayCard />
      </button>

      <div className="video-caption">
        <strong>{story.owner}</strong>
        <span>{story.business}</span>
      </div>
    </div>
  );
}

export default function Stories({ stories }: { stories?: StoryItemDto[] }) {
  const { strings } = useLanguage();
  const displayStories = stories && stories.length > 0 ? stories : defaultStories;

  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRotation((r) => r + 0.48);
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="section on-indigo"
      id="kahaniya"
    >
      <div className="container">
        <div className="section-head reveal-3d">
          <span className="tag on-dark">
            {strings.storiesTag}
          </span>

          <h2 style={{ color: "#fff" }}>
            {strings.storiesTitle}
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,.7)",
            }}
          >
            {strings.storiesDescription}
          </p>
        </div>
      </div>

      <div className="orbit-wrap">
        <div
          className="orbit-ring-3d"
          style={{
            transform: `rotateY(${rotation}deg)`,
          }}
        >
          {displayStories.map((story, i) => (
            <div
              className="orbit-card-3d"
              style={{
                transform: `rotateY(${i * 60}deg) translateZ(380px)`,
              }}
              key={story.owner}
            >
              <VideoThumb story={story} />
            </div>
          ))}
        </div>

        <button
          className="orbit-arrow prev"
          onClick={() => setRotation((r) => r + 60)}
          aria-label="Previous story"
        >
          <IconChevronLeft />
        </button>

        <button
          className="orbit-arrow next"
          onClick={() => setRotation((r) => r - 60)}
          aria-label="Next story"
        >
          <IconChevronRight />
        </button>
      </div>

      <div className="container">
        <div className="orbit-scroll">
          {displayStories.map((story) => (
            <VideoThumb
              story={story}
              key={story.owner}
            />
          ))}
        </div>

        <p className="kahaniya-hint">
          {strings.storyHint}
        </p>
      </div>
    </section>
  );
}