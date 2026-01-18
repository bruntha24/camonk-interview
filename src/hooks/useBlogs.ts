import { useQuery } from '@tanstack/react-query';
import { fetchBlogs, fetchBlogById } from '@/services/blog.api';

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
  });
};

export const useBlog = (id: string) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => fetchBlogById(id),
    enabled: !!id,
  });
};
