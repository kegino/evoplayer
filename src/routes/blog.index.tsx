import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog Evoplayer — Tutoriais, código 98653 e guias de IPTV 4K";
const DESCRIPTION =
  "Artigos e tutoriais oficiais do Evoplayer: instalação com código 98653, Smart TV Samsung/LG/Android TV, TV Box, Fire Stick, dicas 4K H265 e teste grátis no WhatsApp.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos do Blog Evoplayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog Evoplayer"
          title={
            <>
              Guias práticos e tutoriais <span className="gradient-text">Evoplayer</span>
            </>
          }
          description="Tudo o que você precisa para instalar, aplicar o código 98653 e aproveitar streaming 4K H265 sem travamentos em qualquer dispositivo."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group glass-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#34D399]/50"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#0A1613]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#ECFDF5] transition-colors group-hover:text-[#34D399]">
                  {post.title}
                </h2>
                <p className="mt-2.5 line-clamp-2 flex-1 text-sm text-[#8EAFA4]">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#8EAFA4]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
