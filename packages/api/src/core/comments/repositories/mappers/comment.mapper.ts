import type { AlgoliaItem } from "@cracker_news/utils/types/algolia-item.entity";
import type { Comment } from "@cracker_news/api/core/comments/entities/comment.entity";

export function toComment(algoliaItem: AlgoliaItem): Comment {
  return {
    id: algoliaItem.id,
    by: algoliaItem.author,
    text: algoliaItem.text,
    createdAt: algoliaItem.created_at ? new Date(algoliaItem.created_at) : null,
    parentId: algoliaItem.parent_id,
    children: (algoliaItem.children ?? []).map(toComment),
  };
}
