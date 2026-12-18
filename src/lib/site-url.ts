export const fallbackSiteUrl = "https://domf-barberclub.vercel.app";

/**
 * URL pública do site. Defina NEXT_PUBLIC_SITE_URL na Vercel (ou em .env.local)
 * quando o domínio final for outro. O fallback aponta para o domínio padrão do projeto.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl).replace(/\/$/, "");
