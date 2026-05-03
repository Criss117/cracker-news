export const HACKER_NEWS_API_URL = "https://hacker-news.firebaseio.com/v0";
export const ALGOLIA_API_URL = "https://hn.algolia.com/api/v1";
export const HACKER_NEWS_WEB_URL = "https://news.ycombinator.com";
export const CRACKER_NEWS_API_URL = "http://192.168.0.101:8080/api";

export const NEWS_CARD_HEIGHT = 152; // px
export const SCREEN_HEADER_HEIGHT = 100; // px

export const COMMENT_PREVIEW_LENGTH = 350;

export const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
] as const;

export const SUPORTED_LANGUAGES = ["en", "es"] as const;

export const DEFAULT_LANGUAGE = LANGUAGES[0];

export function getLanguage(value: string) {
  return (
    LANGUAGES.find((language) => language.value === value) ?? DEFAULT_LANGUAGE
  );
}

export const STORAGE_KEYS = {
  LANGUAGE: "cracker_news_language",
  FAVORITES: "cracker_news_favorites",
} as const;

export type Language = (typeof LANGUAGES)[number]["value"];
