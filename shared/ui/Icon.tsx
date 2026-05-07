import AppleIcon from "@/assets/icons/apple.svg";
import ArrowLeftIcon from "@/assets/icons/arrow-left.svg";
import ChatIcon from "@/assets/icons/chat.svg";
import GlobeIcon from "@/assets/icons/globe.svg";
import GoogleIcon from "@/assets/icons/google.svg";
import LogoIcon from "@/assets/icons/logo.svg";

const icons = {
  apple: AppleIcon,
  chat: ChatIcon,
  arrowLeft: ArrowLeftIcon,
  google: GoogleIcon,
  logo: LogoIcon,
  globe: GlobeIcon,
} as const;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  size = 24,
  color = "#111",
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  const SvgIcon = icons[name];
  if (typeof SvgIcon !== "function") {
    throw new Error(
      `Icon "${String(name)}": SVG import is not a component (got ${typeof SvgIcon}). ` +
        "Metro is treating .svg as an asset. Stop the dev server and run: npx expo start --clear",
    );
  }
  return <SvgIcon width={size} height={size} color={color} />;
}

