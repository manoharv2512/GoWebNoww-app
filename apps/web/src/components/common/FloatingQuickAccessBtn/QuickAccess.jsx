
import { useEffect, useRef, useState } from "react";
import {
  Plus,
  Phone,
  BookOpen,
  Instagram,
  MessageCircle,
} from "lucide-react";

export default function QuickAccess({
  whatsapp = "919876543210",
  phone = "+919876543210",
  instagram = "https://instagram.com/",
  onMenuClick = () => {},

  mainColor = "#AE4530",
  mainGradient,
  mainActiveColor = "#241F1A",

  whatsappColor = "#25D366",
  callColor = "#1F3A2E",
  menuColor = "#A67C3D",
  instagramColor = "#C13584",

  bottom = "28px",
  right = "28px",

  showWhatsApp = true,
  showCall = true,
  showMenu = true,
  showInstagram = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const actions = [
    {
      id: "whatsapp",
      label: "WhatsApp Us",
      icon: MessageCircle,
      color: whatsappColor,
      href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`,
      visible: showWhatsApp,
      external: true,
    },
    {
      id: "call",
      label: "Call Us",
      icon: Phone,
      color: callColor,
      href: `tel:${phone}`,
      visible: showCall,
    },
    {
      id: "menu",
      label: "View Menu",
      icon: BookOpen,
      color: menuColor,
      visible: showMenu,
      onClick: onMenuClick,
    },
    {
      id: "instagram",
      label: "Instagram",
      icon: Instagram,
      color: instagramColor,
      href: instagram,
      visible: showInstagram,
      external: true,
    },
  ];

  const visibleActions = actions.filter((action) => action.visible);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleAction = (action) => {
    if (action.onClick) action.onClick();
    setIsOpen(false);
  };

  return (
    <>
      <style>{`
        .quick-access {
          position: fixed;
          right: var(--qa-right);
          bottom: var(--qa-bottom);
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          font-family: inherit;
        }

        .qa-main {
          width: 58px;
          height: 58px;
          border: none;
          border-radius: 50%;
          background: var(--qa-main-gradient);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 22px rgba(0,0,0,.25);
          transition: transform .35s ease, background .3s ease;
          position: relative;
          z-index: 2;
          isolation: isolate;
        }

        .qa-main::before {
          content: "";
          position: absolute;
          inset: -5px;
          border: 1.5px solid color-mix(in srgb, var(--qa-main), white 45%);
          border-radius: inherit;
          pointer-events: none;
          z-index: 0;
          animation: qa-pulse 2.4s ease-out infinite;
        }

        @keyframes qa-pulse {
          0%, 100% {
            transform: scale(.94);
            opacity: .58;
          }

          50% {
            transform: scale(1.28);
            opacity: .12;
          }
        }

        .qa-main:hover {
          transform: scale(1.06);
        }

        .quick-access.is-open .qa-main {
          transform: rotate(45deg);
          background: var(--qa-main-active);
        }

        .quick-access.is-open .qa-main::before {
          animation: none;
          opacity: 0;
        }

        .quick-access-actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 13px;
        }

        .qa-action {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--qa-action-color);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          border: none;
          cursor: pointer;
          position: relative;
          box-shadow: 0 4px 15px rgba(0,0,0,.2);

          opacity: 0;
          visibility: hidden;
          transform: translateY(15px) scale(.7);
          pointer-events: none;

          transition:
            opacity .25s ease,
            transform .3s ease,
            visibility .3s ease,
            box-shadow .2s ease;
          transition-delay: 0s;
        }

        .quick-access.is-open .qa-action {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
          pointer-events: auto;
          transition-delay: calc(var(--qa-index) * 55ms);
        }

        .qa-action:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(0,0,0,.3);
        }

        .qa-tooltip {
          position: absolute;
          right: 60px;
          top: 50%;
          transform: translate(5px, -50%);
          background: #241f1a;
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .04em;
          white-space: nowrap;
          padding: 8px 12px;
          border-radius: 5px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: all .2s ease;
        }

        .qa-action:hover .qa-tooltip {
          opacity: 1;
          visibility: visible;
          transform: translate(0, -50%);
        }

        @media (max-width: 600px) {
          .qa-main {
            width: 54px;
            height: 54px;
          }

          .qa-action {
            width: 45px;
            height: 45px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .qa-main,
          .qa-action,
          .qa-tooltip {
            transition: none;
          }

          .qa-main::before {
            animation: none;
          }
        }
      `}</style>

      <div
        ref={containerRef}
        className={`quick-access ${isOpen ? "is-open" : ""}`}
        style={{
          "--qa-main": mainColor,
          "--qa-main-gradient": mainGradient || mainColor,
          "--qa-main-active": mainActiveColor,
          "--qa-bottom": bottom,
          "--qa-right": right,
        }}
      >
        <div className="quick-access-actions">
          {visibleActions.map((action, index) => {
            const Icon = action.icon;

            const content = (
              <>
                <span className="qa-tooltip">{action.label}</span>
                <Icon size={21} strokeWidth={2.2} />
              </>
            );

            const props = {
              className: "qa-action",
              style: {
                "--qa-action-color": action.color,
                "--qa-index": index,
              },
              "aria-label": action.label,
              onClick: () => handleAction(action),
            };

            return action.href ? (
              <a
                key={action.id}
                {...props}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={
                  action.external
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {content}
              </a>
            ) : (
              <button key={action.id} {...props} type="button">
                {content}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="qa-main"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close quick actions" : "Open quick actions"}
          aria-expanded={isOpen}
        >
          <Plus size={27} strokeWidth={2.5} />
        </button>
      </div>
    </>
  );
}
