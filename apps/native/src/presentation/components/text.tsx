import { GeistFonts, type GeistVariants } from "@/integrations/fonts";
import { cn } from "heroui-native";
import type { ComponentProps } from "react";
import { Text as RNText } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

export type FontWeight =
  | "thin"
  | "extralight"
  | "light"
  | "normal"
  | "medium"
  | "semibold"
  | "bold"
  | "extrabold"
  | "black";

export type FontSize = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "muted";

export const textVariants = tv({
  base: "dark:text-white",
  variants: {
    size: {
      h1: "text-5xl font-bold",
      h2: "text-4xl font-bold",
      h3: "text-3xl font-bold",
      h4: "text-2xl font-semibold",
      h5: "text-xl font-semibold",
      h6: "text-lg font-semibold",
      p: "text-base",
      muted: "text-sm text-muted",
    },
  },
  defaultVariants: {
    size: "p",
  },
});

interface Props extends ComponentProps<typeof RNText> {
  variants?: VariantProps<typeof textVariants>;
  ignoreVariants?: boolean;
  fontFamily?: GeistVariants;
}

function font(fontSize: FontSize): GeistVariants {
  switch (fontSize) {
    case "h1":
    case "h2":
    case "h3":
      return GeistFonts.Bold;
    case "h4":
    case "h5":
    case "h6":
      return GeistFonts.SemiBold;
    case "p":
      return GeistFonts.Normal;
    case "muted":
      return GeistFonts.Thin;
  }
}

export function Text({
  className,
  variants,
  ignoreVariants = false,
  fontFamily,
  ...props
}: Props) {
  const fFamily = fontFamily
    ? fontFamily
    : ignoreVariants
      ? font(variants?.size ?? "p")
      : GeistFonts.Normal;

  return (
    <RNText
      style={{
        fontFamily: fFamily,
      }}
      className={cn(ignoreVariants ? "" : textVariants(variants), className)}
      {...props}
    />
  );
}
