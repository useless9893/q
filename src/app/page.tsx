import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { Calendar, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-5 pb-12 border-b border-border-subtle">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-navy-light text-brand-gold border border-brand-gold/20 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Academic Study Guides & Verified Question Papers</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight max-w-3xl mx-auto leading-tight">
          Exam Preparation Guides, Syllabus & Verified Question Papers
        </h1>
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          In-depth revision guides, model solutions, and free downloadable PDF question papers for CBSE, ICSE, and State Boards.
        </p>
      </section>

      {/* Blog Articles Grid */}
      <section className="py-12 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Latest Study Articles</h2>
            <p className="text-sm text-text-secondary mt-0.5">Explore syllabus breakdowns, revision tips, and download official papers.</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-navy-light text-text-secondary border border-border-subtle">
            {posts.length} {posts.length === 1 ? "Article" : "Articles"}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16 bg-bg-card rounded-2xl border border-dashed border-border-default">
            <p className="text-text-muted">No articles published yet. Add markdown posts to <code className="text-brand-gold">content/posts/</code>.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/50 hover:bg-bg-card-hover transition-all duration-200 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-brand-gold px-2.5 py-0.5 rounded-full bg-brand-navy-light border border-border-subtle">
                      {post.category}
                    </span>
                    <span className="text-text-muted flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {post.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-text-primary line-clamp-2 hover:text-brand-gold transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-text-secondary line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-border-subtle flex items-center justify-between">
                  {post.downloads.length > 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      <CheckCircle2 className="w-3.5 h-3.5" /> PDF Included
                    </span>
                  ) : (
                    <span className="text-xs text-text-muted">Study Guide</span>
                  )}

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:text-brand-gold-light transition-colors"
                  >
                    Read & Practice <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
