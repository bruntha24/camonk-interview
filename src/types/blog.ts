export type CategoryType = 'Finance' | 'Career' | 'Regulations' | 'Skills' | 'Technology';

export interface Author {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Blog {
  id: string;
  title: string;
  description: string;
  content: string;
  category: CategoryType;
  readTime: number;
  publishedAt: string;
  image: string;
  author: Author;
  featured?: boolean;
  badge?: string;
  likes: number;
  comments: number;
}

export interface BlogState {
  selectedArticleId: string | null;
}
