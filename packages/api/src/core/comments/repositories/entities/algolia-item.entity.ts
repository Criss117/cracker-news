export interface AlgoliaItem {
  id: number;
  created_at: string | null;
  author: string | null;
  text: string | null;
  parent_id: number | null;
  story_id: number | null;
  created_at_i: number | null;
  type: string | null;
  children?: AlgoliaItem[];
}
