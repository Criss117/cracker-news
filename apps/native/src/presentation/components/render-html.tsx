import React, { useMemo } from "react";
import { Linking, useWindowDimensions } from "react-native";
import RenderHtml, { defaultSystemFonts } from "react-native-render-html";
import { useUniwind } from "uniwind";
import sanitizeHtml from "sanitize-html";

type Props = {
  html: string;
};

function sanitizeArticleHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      "h1",
      "h2",
      "h3",
      "h4",
      "p",
      "strong",
      "em",
      "u",
      "ul",
      "ol",
      "li",
      "a",
      "blockquote",
      "code",
      "pre",
      "br",
      "img",
      "hr",
    ],
    allowedAttributes: {
      a: ["href", "target"],
      img: ["src", "alt", "width", "height"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });
}

const SYSTEM_FONTS = [
  ...defaultSystemFonts,
  "geist-thin",
  "geist-extralight",
  "geist-light",
  "geist-normal",
  "geist-medium",
  "geist-semibold",
  "geist-bold",
  "geist-extrabold",
  "geist-black",
];

const TAGS_STYLES = {
  body: {
    fontFamily: "geist-normal",
  },

  p: {
    fontFamily: "geist-normal",
    fontSize: 17,
    lineHeight: 28,
    marginBottom: 16,
  },

  h1: {
    fontFamily: "geist-bold",
    fontSize: 32,
    lineHeight: 40,
    marginBottom: 20,
    marginTop: 24,
  },

  h2: {
    fontFamily: "geist-semibold",
    fontSize: 26,
    lineHeight: 34,
    marginBottom: 16,
    marginTop: 20,
  },

  h3: {
    fontFamily: "geist-semibold",
    fontSize: 22,
    lineHeight: 30,
    marginBottom: 14,
    marginTop: 18,
  },

  strong: {
    fontFamily: "geist-semibold",
  },

  em: {
    fontFamily: "geist-light",
    fontStyle: "italic",
  },

  a: {
    fontFamily: "geist-medium",
    textDecorationLine: "underline",
  },

  ul: {
    marginBottom: 16,
  },

  ol: {
    marginBottom: 16,
  },

  li: {
    fontFamily: "geist-normal",
    fontSize: 17,
    lineHeight: 28,
    marginBottom: 8,
  },

  blockquote: {
    fontFamily: "geist-light",
    fontSize: 18,
    lineHeight: 28,
    borderLeftWidth: 3,
    paddingLeft: 16,
    marginVertical: 20,
    fontStyle: "italic",
  },

  pre: {
    fontFamily: "geist-medium",
    padding: 16,
    borderRadius: 12,
    marginVertical: 16,
  },

  code: {
    fontFamily: "geist-medium",
    fontSize: 15,
  },

  hr: {
    marginVertical: 24,
  },
} as const;

const DEFAULT_TEXT_PROPS = {
  selectable: true,
} as const;

const RENDERERS_PROPS = {
  a: {
    onPress(_: unknown, href: string) {
      if (href) Linking.openURL(href);
    },
  },
  img: {
    enableExperimentalPercentWidth: true,
  },
} as const;

export function ArticleHtmlRenderer({ html }: Props) {
  const { theme } = useUniwind();
  const { width } = useWindowDimensions();

  const cleanHtml = useMemo(() => sanitizeArticleHtml(html), [html]);

  const baseStyle = useMemo(
    () => ({
      color: theme === "dark" ? "white" : "black",
      fontFamily: "geist-normal",
      fontSize: 17,
      lineHeight: 28,
    }),
    [theme],
  );

  return (
    <RenderHtml
      contentWidth={width - 32}
      source={{ html: cleanHtml }}
      systemFonts={SYSTEM_FONTS}
      enableExperimentalMarginCollapsing
      defaultTextProps={DEFAULT_TEXT_PROPS}
      baseStyle={baseStyle}
      tagsStyles={TAGS_STYLES}
      renderersProps={RENDERERS_PROPS}
    />
  );
}
