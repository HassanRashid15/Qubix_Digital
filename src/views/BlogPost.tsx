'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { Calendar, Clock, ArrowLeft, ArrowUpRight, User } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import { usePageLoading } from '@/hooks/usePageLoading';
import { PageHeaderSkeleton } from '@/components/skeletons';
import { BlogPost as BlogPostType, fetchBlogPost, fetchBlogPosts } from '@/services/blogService';

// Language detection from browser
const getUserLanguage = (): string => {
  const lang = navigator.language || (navigator as any).userLanguage;
  if (lang.startsWith('es')) return 'es';
  if (lang.startsWith('fr')) return 'fr';
  if (lang.startsWith('de')) return 'de';
  if (lang.startsWith('it')) return 'it';
  if (lang.startsWith('pt')) return 'pt';
  return 'en'; // Default to English
};

const BlogPost = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const { isLoading } = usePageLoading({ minLoadTime: 1000 });
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);
  const { projects: otherProjects } = useProjects(3, 1);

  // Scroll to top when component mounts or slug changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [slug]);

  useEffect(() => {
    const loadPost = async () => {
      try {
        // Convert URL slug to post ID (replace spaces with hyphens)
        const postId = slug?.replace(/\s+/g, '-');
        const userLang = getUserLanguage();
        const blogPost = await fetchBlogPost(postId || '', userLang);
        setPost(blogPost);

        // Load related posts
        const allPosts = await fetchBlogPosts(userLang);
        const related = allPosts
          .filter(p => p.id !== postId)
          .slice(0, 2);
        setRelatedPosts(related);
      } catch (error) {
        console.error('Error loading blog post:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPost();
    }
  }, [slug]);

  if (isLoading || loading) {
    return (
      <>
<Layout>
          <PageHeaderSkeleton />
        </Layout>
      </>
    );
  }

  if (!post) {
    return (
      <>
<Layout>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
              <p className="text-muted-foreground mb-8">
                The blog post you're looking for doesn't exist.
              </p>
              <Link href="/blog"
                className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </Layout>
      </>
    );
  }

  return (
    <>
<Layout>
        {/* Hero Section */}
        <section className="py-20 lg:py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <Link href="/blog"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              <div className="mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  {post.category}
                </span>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  {post.title}
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <User className="w-4 h-4" />
                        {post.author.name}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-12">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 lg:py-20 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <article className="prose prose-lg max-w-none">
                <div 
                  dangerouslySetInnerHTML={{ 
                    __html: post.content
                      // Convert plain text to HTML
                      .split('\n\n')
                      .map(paragraph => {
                        // Handle headers
                        if (paragraph.startsWith('# ')) {
                          return `<h1>${paragraph.substring(2)}</h1>`;
                        } else if (paragraph.startsWith('## ')) {
                          return `<h2>${paragraph.substring(3)}</h2>`;
                        } else if (paragraph.startsWith('### ')) {
                          return `<h3>${paragraph.substring(4)}</h3>`;
                        }
                        // Handle lists
                        else if (paragraph.includes('\n- ')) {
                          const items = paragraph.split('\n- ').filter(item => item.trim()).map(item => `<li>${item.trim()}</li>`).join('');
                          return `<ul>${items}</ul>`;
                        }
                        // Handle code blocks
                        else if (paragraph.includes('```')) {
                          const codeMatch = paragraph.match(/```(\w+)?\n?([\s\S]*?)```/);
                          if (codeMatch) {
                            const language = codeMatch[1] || '';
                            const code = codeMatch[2];
                            return `<pre><code class="language-${language}">${code}</code></pre>`;
                          }
                        }
                        // Handle inline code
                        else if (paragraph.includes('`')) {
                          return `<p>${paragraph.replace(/`([^`]+)`/g, '<code>$1</code>')}</p>`;
                        }
                        // Handle regular paragraphs
                        else if (paragraph.trim()) {
                          return `<p>${paragraph}</p>`;
                        }
                        return '';
                      })
                      .join('\n')
                  }} 
                />
              </article>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="mt-20 pt-12 border-t border-border">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-8">
                    Related Articles
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-8">
                    {relatedPosts.map(relatedPost => (
                      <Link
                        key={relatedPost.id} href={`/blog/${relatedPost.id}`}
                        className="block group"
                      >
                        <article className="bg-card rounded-2xl overflow-hidden border border-border hover-lift transition-all h-full">
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img
                              src={relatedPost.image}
                              alt={relatedPost.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/90 text-foreground text-xs font-medium">
                              {relatedPost.category}
                            </span>
                          </div>
                          <div className="p-6">
                            <h4 className="font-display text-lg font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                              {relatedPost.title}
                            </h4>
                            <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                              {relatedPost.excerpt}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <img
                                  src={relatedPost.author.avatar}
                                  alt={relatedPost.author.name}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                <span className="text-sm text-muted-foreground">{relatedPost.author.name}</span>
                              </div>
                              <span className="text-xs text-muted-foreground">{relatedPost.readTime}</span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* More Projects Section */}
        {otherProjects.length > 0 && (
          <section className="py-16 lg:py-24 border-t border-border/40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-10">
                <h2 className="font-display text-2xl font-bold text-foreground">More Projects</h2>
                <Link
                  href="/portfolio"
                  className="text-muted-foreground hover:text-foreground text-sm inline-flex items-center gap-2 transition-colors"
                >
                  See All
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherProjects.map((proj, index) => (
                  <div
                    key={proj.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <Link
                      href={`/portfolio/${proj.id}`}
                      className="group block"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                      <div className="rounded-2xl overflow-hidden border border-border/40 bg-card hover:border-border transition-colors">
                        <div className="aspect-[16/10] overflow-hidden bg-muted">
                          {proj.image ? (
                            <img
                              src={proj.image}
                              alt={proj.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full gradient-primary opacity-20" />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                            {proj.title}
                          </h3>
                          {proj.subtitle && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                              {proj.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </Layout>
    </>
  );
};

export default BlogPost;
