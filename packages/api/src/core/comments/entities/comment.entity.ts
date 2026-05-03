export interface Comment {
  id: number;
  by: string | null;
  text: string | null;
  createdAt: Date | null;
  parentId: number | null;
  children: Comment[];
}
