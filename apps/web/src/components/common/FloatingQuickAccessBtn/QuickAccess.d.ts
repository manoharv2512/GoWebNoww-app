import type { ComponentType } from "react";

export interface QuickAccessProps {
  whatsapp?: string;
  phone?: string;
  instagram?: string;
  onMenuClick?: () => void;

  mainColor?: string;
  mainGradient?: string;
  mainActiveColor?: string;

  whatsappColor?: string;
  callColor?: string;
  menuColor?: string;
  instagramColor?: string;

  bottom?: string;
  right?: string;

  showWhatsApp?: boolean;
  showCall?: boolean;
  showMenu?: boolean;
  showInstagram?: boolean;
}

declare const QuickAccess: ComponentType<QuickAccessProps>;

export default QuickAccess;
