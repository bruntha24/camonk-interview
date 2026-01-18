import { Calendar, Clock, Tag } from 'lucide-react';
import { Blog, CategoryType } from '@/types/blog';
import { cn } from '@/lib/utils';

interface ArticleMetaProps {
  blog: Blog;
}

const categoryColors: Record<CategoryType, string> = {
  Finance: 'bg-category-finance/10 text-category-finance border-category-finance/20',
  Career: 'bg-category-career/10 text-category-career border-category-career/20',
  Regulations: 'bg-category-regulations/10 text-category-regulations border-category-regulations/20',
  Skills: 'bg-category-skills/10 text-category-skills border-category-skills/20',
  Technology: 'bg-category-technology/10 text-category-technology border-category-technology/20',
};

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function ArticleMeta({ blog }: ArticleMetaProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className={cn('flex items-center gap-2 px-4 py-2 rounded-xl border', categoryColors[blog.category])}>
        <Tag className="w-4 h-4" />
        <span className="text-sm font-medium">{blog.category}</span>
      </div>
      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary border border-border">
        <Clock className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{blog.readTime} min read</span>
      </div>
      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary border border-border">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{formatDate(blog.publishedAt)}</span>
      </div>
    </div>
  );
}
