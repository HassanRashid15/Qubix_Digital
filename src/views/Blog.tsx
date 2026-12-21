'use client';

import Link from 'next/link';

import { useState, useEffect, useMemo } from 'react';
import Layout from '@/components/layout/Layout';
import { Calendar, Clock, ArrowRight, Search, Globe, Flame, TrendingUp, Zap, CheckCircle2, AlertCircle } from 'lucide-react';
import { usePageLoading } from '@/hooks/usePageLoading';
import { PageHeaderSkeleton, SectionSkeleton, CTASkeleton } from '@/components/skeletons';
import { Skeleton } from '@/components/ui/skeleton';
import { BlogPost, fetchBlogPosts, searchBlogPosts, getPostsByCategory } from '@/services/blogService';

const categories = ['All', 'Web Development', 'Design', 'Technology', 'Mobile', 'DevOps', 'AI/ML'];

// Language options
const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
];

const FeaturedPostSkeleton = () => (
  <section className="py-16 lg:py-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
        <div>
          <Skeleton className="h-6 w-32 mb-4 rounded-full" />
          <Skeleton className="h-10 w-full mb-2" />
          <Skeleton className="h-10 w-3/4 mb-4" />
          <Skeleton className="h-5 w-full mb-2" />
          <Skeleton className="h-5 w-5/6 mb-6" />
          <div className="flex items-center gap-4 mb-6">
            <Skeleton className="w-10 h-10 rounded-full" />
            <div>
              <Skeleton className="h-5 w-28 mb-1" />
              <Skeleton className="h-4 w-36" />
            </div>
          </div>
          <Skeleton className="h-5 w-32" />
        </div>
      </div>
    </div>
  </section>
);

const Blog = () => {
  const { isLoading } = usePageLoading({ minLoadTime: 1000 });
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [activeTab, setActiveTab] = useState<'latest' | 'trending' | 'popular'>('latest');
  const postsPerPage = 6;
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const tabs = [
    { id: 'latest' as const, label: 'Latest', icon: Zap },
    { id: 'trending' as const, label: 'Trending', icon: TrendingUp },
    { id: 'popular' as const, label: 'Popular', icon: Flame },
  ];

  const tabSortedPosts = useMemo(() => {
    const posts = [...filteredPosts];
    if (activeTab === 'trending') {
      return posts.sort((a, b) => {
        const aMin = parseInt(a.readTime) || 0;
        const bMin = parseInt(b.readTime) || 0;
        return bMin - aMin;
      });
    }
    if (activeTab === 'popular') {
      return posts.filter(p => p.image && !p.image.includes('unsplash.com/photo-15')).concat(
        posts.filter(p => !p.image || p.image.includes('unsplash.com/photo-15'))
      );
    }
    return posts;
  }, [filteredPosts, activeTab]);

  // Scroll to top when page loads or when language changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, []);

  // Scroll to top when language changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [selectedLanguage]);

  // Fetch blog posts on component mount
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const posts = await fetchBlogPosts(selectedLanguage);
        setBlogPosts(posts);
        setFilteredPosts(posts);
        setCurrentPage(1); // Reset to first page when language changes
      } catch (error) {
        console.error('Error loading blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [selectedLanguage]);

  // Filter posts by category
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredPosts(blogPosts);
    } else {
      const filtered = blogPosts.filter(post => post.category === selectedCategory);
      setFilteredPosts(filtered);
    }
  }, [selectedCategory, blogPosts]);

  // Search posts
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
    if (query.trim()) {
      const searched = await searchBlogPosts(query);
      setFilteredPosts(searched);
    } else {
      // Reset to category filter
      if (selectedCategory === 'All') {
        setFilteredPosts(blogPosts);
      } else {
        const filtered = blogPosts.filter(post => post.category === selectedCategory);
        setFilteredPosts(filtered);
      }
    }
  };

  // Newsletter subscription handler
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterStatus('loading');
    setNewsletterMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newsletterEmail }),
      });

      const data = await response.json();

      if (response.ok) {
        setNewsletterStatus('success');
        setNewsletterMessage('Successfully subscribed! Check your inbox for confirmation.');
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
        setNewsletterMessage(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (error) {
      setNewsletterStatus('error');
      setNewsletterMessage('An error occurred. Please try again.');
    }
  };

  // Pagination calculations (driven by tab-sorted list)
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = tabSortedPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(tabSortedPosts.length / postsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Scroll to top when changing pages
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  };

  if (isLoading || loading) {
    return (
      <>
<Layout>
          <PageHeaderSkeleton />
          <section className="py-8 border-b border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap justify-center gap-3">
                {Array.from({ length: 7 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-32 rounded-full" />
                ))}
              </div>
            </div>
          </section>
          <FeaturedPostSkeleton />
          <SectionSkeleton cardCount={5} cardVariant="blog" columns={3} />
          <CTASkeleton />
        </Layout>
      </>
    );
  }

  return (
    <>
<Layout>
        {/* Hero Section */}
        <section className="py-20 lg:py-28 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-in">
                  <span>Our Blog</span>
                </div>
                
                {/* Language Selector */}
                <div className="relative">
                  <button
                    onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    {languages.find(lang => lang.code === selectedLanguage)?.flag} {' '}
                    {languages.find(lang => lang.code === selectedLanguage)?.name}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showLanguageDropdown && (
                    <div className="absolute top-full mt-2 right-0 bg-background border border-border rounded-lg shadow-lg z-50 min-w-[150px]">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setSelectedLanguage(lang.code);
                            setShowLanguageDropdown(false);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-secondary transition-colors flex items-center gap-2 text-sm"
                        >
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
                Insights & <span className="text-gradient">Ideas</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Stay up to date with the latest trends in web development, design, and technology from our team of experts.
              </p>
            </div>
          </div>
        </section>

        {/* Search Bar */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Filter */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === selectedCategory
                      ? 'gradient-primary text-primary-foreground shadow-glow'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <section className="py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden group">
                  <img
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    Featured
                  </span>
                </div>
                <div className="animate-fade-in-up">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    {filteredPosts[0].category}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {filteredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={filteredPosts[0].author.avatar}
                      alt={filteredPosts[0].author.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{filteredPosts[0].author.name}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {filteredPosts[0].date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {filteredPosts[0].readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Link href={`/blog/${filteredPosts[0].id}`}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                  >
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Blog Grid */}
        <section className="py-16 lg:py-20 gradient-subtle">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Tab bar + heading row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {searchQuery ? 'Search Results' : activeTab === 'latest' ? 'Latest Articles' : activeTab === 'trending' ? 'Trending Articles' : 'Popular Articles'}
                {filteredPosts.length === 0 && searchQuery && (
                  <span className="text-lg font-normal text-muted-foreground ml-4">
                    No results found for "{searchQuery}"
                  </span>
                )}
              </h2>

              {!searchQuery && (
                <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/60 border border-border">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setCurrentPage(1);
                        }}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          active
                            ? 'gradient-primary text-primary-foreground shadow-glow'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            {filteredPosts.length > 0 ? (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentPosts.map((post, index) => (
                    <article
                      key={post.id}
                      className="group bg-card rounded-2xl overflow-hidden border border-border hover-lift animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/90 text-foreground text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-lg font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          <Link href={`/blog/${post.id}`}>{post.title}</Link>
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <span className="text-sm text-muted-foreground">{post.author.name}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{post.readTime}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center mt-12">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-lg border border-border bg-background text-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Previous
                      </button>
                      
                      {Array.from({ length: totalPages }, (_, index) => (
                        <button
                          key={index + 1}
                          onClick={() => paginate(index + 1)}
                          className={`w-10 h-10 rounded-lg border transition-colors ${
                            currentPage === index + 1
                              ? 'bg-primary text-primary-foreground border-primary'
                              : 'border-border bg-background text-foreground hover:bg-secondary'
                          }`}
                        >
                          {index + 1}
                        </button>
                      ))}
                      
                      <button
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 rounded-lg border border-border bg-background text-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  {searchQuery 
                    ? `No articles found matching "${searchQuery}". Try a different search term.`
                    : 'No articles available at the moment. Check back soon!'
                  }
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get the latest articles and insights delivered straight to your inbox.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  disabled={newsletterStatus === 'loading'}
                  className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'loading'}
                  className="px-6 py-3 rounded-lg gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {newsletterStatus === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </form>
              {newsletterStatus === 'success' && (
                <div className="mt-4 flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{newsletterMessage}</span>
                </div>
              )}
              {newsletterStatus === 'error' && (
                <div className="mt-4 flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-5 h-5" />
                  <span>{newsletterMessage}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Blog;
