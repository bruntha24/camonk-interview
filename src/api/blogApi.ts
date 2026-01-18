import { Blog } from '@/types/blog';
import { mockBlogs } from '@/data/mockBlogs';

/* ------------------------------
   FETCH ALL BLOGS
-------------------------------- */
export const fetchBlogs = async (): Promise<Blog[]> => {
  await new Promise((r) => setTimeout(r, 500));
  return mockBlogs;
};

/* ------------------------------
   FETCH BLOG BY ID
-------------------------------- */
export const fetchBlogById = async (
  id: string
): Promise<Blog | null> => {
  await new Promise((r) => setTimeout(r, 300));
  return mockBlogs.find((b) => b.id === id) || null;
};

/* ------------------------------
   CREATE / POST BLOG
-------------------------------- */
export type CreateBlogInput = Omit<
  Blog,
  'id' | 'publishedAt' | 'likes' | 'comments'
>;

export const createBlog = async (
  data: CreateBlogInput
): Promise<Blog> => {
  await new Promise((r) => setTimeout(r, 500));

  const newBlog: Blog = {
    ...data,
    id: crypto.randomUUID(),
    publishedAt: new Date().toISOString().split('T')[0],
    likes: 0,
    comments: 0,
  };

  mockBlogs.unshift(newBlog);
  return newBlog;
};
