import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { Blog, CategoryType } from '@/types/blog';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ArticleCardProps {
  blog: Blog;
  isActive?: boolean;
  variant?: 'sidebar' | 'featured';
}

const categoryColors: Record<CategoryType, string> = {
  Finance: 'bg-category-finance text-white',
  Career: 'bg-category-career text-white',
  Regulations: 'bg-category-regulations text-white',
  Skills: 'bg-category-skills text-white',
  Technology: 'bg-category-technology text-white',
};

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return '1 day ago';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  const weeks = Math.floor(diffInDays / 7);
  if (diffInDays < 30) return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
  const months = Math.floor(diffInDays / 30);
  return `${months} ${months === 1 ? 'month' : 'months'} ago`;
}

export function ArticleCard({ blog, isActive, variant = 'sidebar' }: ArticleCardProps) {
  if (variant === 'featured') {
    return (
      <Link 
        to={`/blog/${blog.id}`}
        className="group block"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-64 md:h-80 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Badge className={cn('text-xs', categoryColors[blog.category])}>
                {blog.category}
              </Badge>
              <span className="text-white/80 text-sm flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {blog.readTime} min read
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {blog.title}
            </h2>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link 
      to={`/blog/${blog.id}`}
      className={cn(
        'block p-4 rounded-xl transition-all duration-200 hover:bg-secondary/50',
        isActive && 'active-article'
      )}
    >
      <div className="flex items-start gap-3 mb-2">
        <Badge className={cn('text-xs shrink-0', categoryColors[blog.category])}>
          {blog.category}
        </Badge>
        {blog.badge && (
          <Badge variant="outline" className="text-xs shrink-0">
            {blog.badge}
          </Badge>
        )}
      </div>
      <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {blog.title}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
        {blog.description}
      </p>
      <span className="text-xs text-muted-foreground">
        {formatTimeAgo(blog.publishedAt)}
      </span>
    </Link>
  );
}
