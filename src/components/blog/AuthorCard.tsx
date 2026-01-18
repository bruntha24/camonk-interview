import { Heart, MessageCircle } from 'lucide-react';
import { Author } from '@/types/blog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface AuthorCardProps {
  author: Author;
  likes: number;
  comments: number;
}

export function AuthorCard({ author, likes, comments }: AuthorCardProps) {
  return (
    <div className="flex items-center justify-between py-6 border-t border-border mt-8">
      <div className="flex items-center gap-4">
        <Avatar className="w-12 h-12">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-semibold text-foreground">{author.name}</h4>
          <p className="text-sm text-muted-foreground">{author.role}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
          <Heart className="w-4 h-4" />
          <span>{likes}</span>
        </Button>
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
          <MessageCircle className="w-4 h-4" />
          <span>{comments}</span>
        </Button>
      </div>
    </div>
  );
}
