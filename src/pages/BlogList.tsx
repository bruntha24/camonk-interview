import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Share2, ThumbsUp, MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Container } from '@/components/layout/Container';
import { BlogHero } from '@/components/blog/BlogHero';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { ArticleSidebar } from '@/components/blog/ArticleSidebar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useBlogs } from '@/hooks/useBlogs';
import { setSelectedArticle } from '@/app/store';
import { RootState } from '@/app/store';

export default function BlogList() {
  const dispatch = useDispatch();
  const { data: blogs, isLoading } = useBlogs();
  const selectedArticleId = useSelector((state: RootState) => state.blog.selectedArticleId);

  const featuredBlog = blogs?.find(b => b.featured) || blogs?.[0];
  const sidebarBlogs = blogs?.filter(b => b.id !== featuredBlog?.id) || [];

  useEffect(() => {
    if (featuredBlog && !selectedArticleId) {
      dispatch(setSelectedArticle(featuredBlog.id));
    }
  }, [featuredBlog, selectedArticleId, dispatch]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Container>
          <BlogHero />

          {isLoading ? (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <Skeleton className="h-96 rounded-2xl" />
              </div>
              <div className="lg:col-span-2">
                <Skeleton className="h-80 rounded-2xl" />
              </div>
            </div>
          ) : (
            // ✅ Merge background for sidebar + featured article
            <div className="bg-blue-50 rounded-2xl p-6 grid lg:grid-cols-3 gap-8 pb-8">
              {/* Sidebar */}
              <div className="lg:col-span-1 order-2 lg:order-1">
                <ArticleSidebar 
                  blogs={sidebarBlogs} 
                  activeId={selectedArticleId || undefined}
                />
              </div>

              {/* Featured Article */}
              <div className="lg:col-span-2 order-1 lg:order-2">
                {featuredBlog && (
                  <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
                    <ArticleCard blog={featuredBlog} variant="featured" />

                    <div className="p-6">
                      {/* Metadata */}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <span><strong>Category:</strong> Fintech & AI</span>
                        <span><strong>Read Time:</strong> 5 Mins</span>
                        <span><strong>Date:</strong> Oct 24, 2023</span>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4">
                        {featuredBlog.description}
                      </p>

                      {/* Share Button */}
                      <Button className="gap-2 mb-6">
                        <Share2 className="w-4 h-4" />
                        Share Article
                      </Button>

                      {/* Article Content */}
                      <div className="prose prose-md max-w-none">
                        <p>
                          “The intersection of finance and technology has never been more vibrant. As we look towards 2024, the role of the Chartered Accountant is evolving from mere bookkeeping to strategic financial analysis powered by AI.”
                        </p>

                        <h2>The Rise of Automated Accounting</h2>
                        <p>
                          Automation is no longer a buzzword; it’s a reality. Routine tasks like data entry, reconciliation, and payroll processing are being automated at an unprecedented pace. This shift allows finance professionals to focus on high-value activities such as:
                        </p>
                        <ul>
                          <li>Strategic financial planning and analysis (FP&A)</li>
                          <li>Risk management and compliance auditing</li>
                          <li>Advisory services for business growth and sustainability</li>
                        </ul>

                        <h2>Blockchain: Beyond Cryptocurrency</h2>
                        <p>
                          While Bitcoin grabs the headlines, the underlying technology—blockchain—is quietly revolutionizing auditing. The immutable ledger provides a ‘single source of truth’ that could potentially eliminate the need for sampling in audits, allowing for 100% verification of transactions.
                        </p>

                        <blockquote className="bg-blue-100 border-l-4 border-blue-400 pl-4 py-2">
                          The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one.
                        </blockquote>

                        <h2>Preparing for the Shift</h2>
                        <p>
                          To stay relevant, CAs must upskill. Understanding Python for data analysis, mastering visualization tools like PowerBI, and getting comfortable with AI-driven ERP systems are now essential skills. The traditional syllabus provides the foundation, but continuous learning builds expertise.
                        </p>
                      </div>

                      {/* Author Section */}
                      <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                        <div className="flex items-center gap-4">
                          <img 
                            src={featuredBlog.author.avatar} 
                            alt={featuredBlog.author.name} 
                            className="w-12 h-12 rounded-full"
                          />
                          <div>
                            <p className="font-medium">Written by {featuredBlog.author.name}</p>
                            <p className="text-sm text-muted-foreground">{featuredBlog.author.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" /> {featuredBlog.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" /> {featuredBlog.comments}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </Container>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white mt-12">
        <Container>
          <div className="flex flex-col md:flex-row justify-between gap-8 py-10">
            {/* Brand Section */}
            <div>
              <h2 className="text-xl font-bold">CA Monk</h2>
              <p className="mt-2 text-muted-foreground max-w-xs">
                Empowering the next generation of financial leaders with tools, community, and knowledge.
              </p>
            </div>

            {/* Navigation Columns */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Resources</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Blog</li>
                  <li>Webinars</li>
                  <li>Case Studies</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Platform</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Job Board</li>
                  <li>Practice Tests</li>
                  <li>Mentorship</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Connect</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>LinkedIn</li>
                  <li>Twitter</li>
                  <li>Instagram</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
