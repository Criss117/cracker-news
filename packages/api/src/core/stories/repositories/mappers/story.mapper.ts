import type { StorySummary } from "@api/core/stories/entities/story.entity";
import type { HackerNewsItem } from "@api/core/stories/repositories/entities/hacker-news-item.entity";

export function toStorySummary(hackerNewsItem: HackerNewsItem): StorySummary {
  return {
    id: hackerNewsItem.id,
    deleted: hackerNewsItem.deleted,
    type: hackerNewsItem.type,
    by: hackerNewsItem.by,
    time: hackerNewsItem.time,
    text: hackerNewsItem.text,
    dead: hackerNewsItem.dead,
    poll: hackerNewsItem.poll,
    url: hackerNewsItem.url,
    score: hackerNewsItem.score,
    title: hackerNewsItem.title,
    descendants: hackerNewsItem.descendants,
    totalComments: hackerNewsItem.kids?.length || 0,
  };
}

export function mapManyitemsToDomain(
  hackerNewsItem: HackerNewsItem[],
): StorySummary[] {
  return hackerNewsItem.map((item) => toStorySummary(item));
}
