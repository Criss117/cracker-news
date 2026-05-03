import type { Comment } from "@api/core/comments/entities/comment.entity";
import type { AlgoliaItem } from "@api/core/comments/repositories/entities/algolia-item.entity";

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
