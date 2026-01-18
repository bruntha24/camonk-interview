import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/layout/Container';
import { ArticleMeta } from '@/components/blog/ArticleMeta';
import { ArticleContent } from '@/components/blog/ArticleContent';
import { AuthorCard } from '@/components/blog/AuthorCard';
import { ArticleSidebar } from '@/components/blog/ArticleSidebar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useBlog, useBlogs } from '@/hooks/useBlogs';

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: blog, isLoading } = useBlog(id || '');
  const { data: allBlogs } = useBlogs();

  const otherBlogs = allBlogs?.filter(b => b.id !== id) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Container className="py-8">
            <Skeleton className="h-8 w-32 mb-6" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <Skeleton className="h-96 rounded-2xl" />
          </Container>
        </main>
        <Footer />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Article not found</h1>
            <Button asChild>
              <Link to="/">Go back to blog</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <Container className="py-8">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6 -ml-3 text-muted-foreground hover:text-foreground">
            <Link to="/" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Article Header */}
              <article className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden animate-fade-in">
                {/* Featured Image */}
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 md:h-80 object-cover"
                />

                <div className="p-6 md:p-8">
                  {/* Title */}
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    {blog.title}
                  </h1>

                  {/* Meta */}
                  <ArticleMeta blog={blog} />

                  {/* Content */}
                  <div className="mt-8">
                    <ArticleContent content={blog.content} />
                  </div>

                  {/* Author */}
                  <AuthorCard 
                    author={blog.author} 
                    likes={blog.likes} 
                    comments={blog.comments} 
                  />
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ArticleSidebar blogs={otherBlogs} activeId={id} />
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
