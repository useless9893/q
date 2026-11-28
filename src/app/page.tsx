import { getAllPosts } from "@/lib/blog";
import ArticleDirectory from "./ArticleDirectory";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section */}
      <section className="text-center space-y-4 pb-8 sm:pb-10 border-b border-border-subtle">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
          <span>Verified Academic Repository</span>
        </div>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight max-w-3xl mx-auto leading-tight font-outfit">
          Board Question Papers & Study Guides
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Syllabus blueprints, step-by-step marking schemes, and free downloadable PDF question papers for CBSE, ICSE, and State Boards.
        </p>
      </section>

      {/* Directory Section */}
      <section className="py-10">
        <ArticleDirectory initialPosts={posts} />
      </section>
    </div>
  );
}
