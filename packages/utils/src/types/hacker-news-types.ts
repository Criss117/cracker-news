/** Unique ID of a Hacker News item, positive integer */
export type HackerNewsItemId = number;
/** Unique ID of a Hacker News user, alphanumeric */
export type HackerNewsUserId = string;

/** Possible type of a Hacker News item */
export type HackerNewsItemType =
  | "job"
  | "story"
  | "comment"
  | "poll"
  | "pollopt";

/**
 * A Hacker news item
 */
export interface HackerNewsItem {
  /**
   * The item's unique id.
   */
  id: number;

  /**
   * `true` if the item is deleted.
   */
  deleted?: boolean;

  /**
   * The type of item. One of `job`, `story`, `comment`, `poll`, or `pollopt`.
   */
  type?: HackerNewsItemType;

  /**
   * The username of the item's author.
   */
  by?: string;

  /**
   * Creation date of the item, in Unix Time.
   */
  time?: number;

  /**
   * The comment, story or poll text. HTML.
   */
  text?: string;

  /**
   * `true` if the item is dead.
   */
  dead?: boolean;

  /**
   * The comment's parent: either another comment or the relevant story.
   */
  parent?: number;

  /**
   * The pollopt's associated poll.
   */
  poll?: number;

  /**
   * The ids of the item's comments, in ranked display order.
   */
  kids?: number[];

  /**
   * The URL of the story.
   */
  url?: string;

  /**
   * The story's score, or the votes for a pollopt.
   */
  score?: number;

  /**
   * The title of the story, poll or job. HTML.
   */
  title?: string;

  /**
   * A list of related pollopts, in display order.
   */
  parts?: number[];

  /**
   * In the case of stories or polls, the total comment count.
   */
  descendants?: number;
}

/**
 * Hacker news user data
 */
export interface HackerNewsUser {
  /** The user's unique username. Case-sensitive. Required. */
  id: HackerNewsUserId;
  /** Delay in minutes between a comment's creation and its visibility to other users. */
  delay: number;
  /** Creation date of the user, in Unix Time. */
  created: number;
  /** The user's karma. */
  karma: number;
  /** The user's optional self-description. HTML. */
  about: string;
  /** List of the user's stories, polls and comments. */
  submitted: number;
}

export const HackerNewsStory = {
  TOP: "top",
  NEW: "new",
  BEST: "best",
  ASK: "ask",
  SHOW: "show",
  JOB: "job",
} as const;

export type HackerNewsStoryType =
  (typeof HackerNewsStory)[keyof typeof HackerNewsStory];
