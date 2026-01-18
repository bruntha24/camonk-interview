import { Blog } from '@/types/blog';
import { ArticleCard } from './ArticleCard';

interface ArticleSidebarProps {
  blogs: Blog[];
  activeId?: string;
}

export function ArticleSidebar({ blogs, activeId }: ArticleSidebarProps) {
  return (
    <aside className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-foreground">Latest Articles</h2>
      </div>
      <div className="divide-y divide-border">
        {blogs.map((blog) => (
          <ArticleCard 
            key={blog.id} 
            blog={blog} 
            isActive={blog.id === activeId}
          />
        ))}
      </div>
    </aside>
  );
}
