import { posts } from "@/data/posts";

export default function Blog() {
  return (
    <main className="min-h-screen bg-[#eef4fb] text-[#183b6b]">

      {/* ── HEADER ── */}
      <section className="px-6 pt-36 pb-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-[family-name:var(--font-playfair)] text-[#183b6b] mb-4">
            Blog
          </h1>
          <div className="text-[#8aa4c7] text-2xl mb-6">~~</div>
          <p className="text-[#355070] text-lg md:text-xl leading-relaxed max-w-2xl">
            Papers, ideas, and topics I find fascinating — written in English and
            Spanish, because science should be accessible to everyone.
          </p>
        </div>
      </section>

      {/* ── POSTS ── */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">

          {posts.length === 0 && (
            <p className="text-[#8aa4c7] text-center py-20 text-lg">
              Posts coming soon ✦
            </p>
          )}

          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-[#dbe7f5] rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
            >
              <div className="flex flex-col md:flex-row">

                {/* THUMBNAIL */}
                {post.thumbnail && (
                  <div className="md:w-64 md:shrink-0">
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full h-52 md:h-full object-cover"
                    />
                  </div>
                )}

                {/* CONTENT */}
                <div className="p-7 flex flex-col justify-between gap-5">

                  {/* Top: date + language badge */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#8aa4c7] uppercase tracking-widest">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-xs bg-[#e5f1ff] text-[#355070] px-2 py-0.5 rounded-full uppercase tracking-wide">
                      {post.language === "es" ? "Español" : "English"}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl md:text-2xl font-semibold text-[#183b6b] leading-snug">
                    {post.title}
                  </h2>

                  {/* Summary */}
                  <p className="text-[#355070] leading-relaxed text-sm md:text-base">
                    {post.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#eef4fb] text-[#5b7db1] px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center gap-5 pt-1">

                    {post.reelUrl && (
                      <a
                        href={post.reelUrl}
                        target="_blank"
                        className="flex items-center gap-2 text-sm font-medium text-[#355070] hover:text-[#183b6b] transition"
                      >
                        {/* Instagram icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                        </svg>
                        Watch reel
                      </a>
                    )}

                    {post.paperUrl && (
                      <a
                        href={post.paperUrl}
                        target="_blank"
                        className="flex items-center gap-2 text-sm font-medium text-[#355070] hover:text-[#183b6b] transition"
                      >
                        {/* Paper icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                          <polyline points="14 2 14 8 20 8"/>
                          <line x1="16" x2="8" y1="13" y2="13"/>
                          <line x1="16" x2="8" y1="17" y2="17"/>
                          <polyline points="10 9 9 9 8 9"/>
                        </svg>
                        Read paper
                      </a>
                    )}

                  </div>
                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* ── FOOTER CTA ── */}
      <section className="px-6 py-16 text-center">
        <p className="text-[#8aa4c7] text-sm mb-3">Follow along on Instagram</p>
        <a
          href="https://www.instagram.com/callmeposhe/"
          target="_blank"
          className="inline-flex items-center gap-2 bg-[#5b7db1] hover:bg-[#4a6a99] text-white px-7 py-3 rounded-full font-medium transition shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
          </svg>
          @callmeposhe
        </a>
      </section>

    </main>
  );
}
