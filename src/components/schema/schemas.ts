import { BRAND } from "@/content";
import type { BlogPost } from "@/content";

type Faq = { question: string; answer: string };

/**
 * FAQPage — para secciones de preguntas frecuentes. Habilita resultados
 * enriquecidos en Google y hace el contenido citable por asistentes de IA.
 */
export function faqPageSchema(faqs: Faq[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/**
 * BlogPosting — para los artículos del blog. Aporta autoría (E-E-A-T),
 * fecha y editor, reforzando la relevancia del contenido médico.
 */
export function blogPostingSchema(post: BlogPost): Record<string, unknown> {
  const url = `${BRAND.SITE_URL}/blog/${post.slug}`;
  const image = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${BRAND.SITE_URL}${post.coverImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "es-CO",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Person",
      name: "Dra. Sandra Liliana Rodríguez",
      jobTitle: "Prostodoncista",
      url: BRAND.SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND.SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${BRAND.SITE_URL}/logo.webp`,
      },
    },
  };
}
