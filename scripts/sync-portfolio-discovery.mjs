import { readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const write = (path, text) => writeFile(new URL(path, root), text);
const content = JSON.parse(await read('src/lib/portfolio-content.json'));
let projects = JSON.parse(await read('src/lib/portfolio-projects.json'));
const env = { ...loadEnv('production', process.cwd(), 'VITE_'), ...process.env };
if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_PUBLISHABLE_KEY) {
  try {
    const response = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/portfolio_projects?select=*&active=eq.true&order=position.asc`, { headers: { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('Public project read unavailable');
    const rows = await response.json();
    if (!Array.isArray(rows) || rows.some(row => typeof row.title !== 'string' || typeof row.link !== 'string')) throw new Error('Invalid project snapshot');
    projects = rows;
    await write('src/lib/portfolio-projects.json', JSON.stringify(projects, null, 2) + '\n');
  } catch { console.warn('Public projects unavailable: using the last verified portfolio snapshot.'); }
}
projects = projects.filter(project => project.active).sort((a,b) => a.position-b.position);
const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const contactSource = await read('src/components/ContactSection.tsx');
const socials = [...contactSource.matchAll(/href: "([^"]+)", label: "([^"]+)"(?:, subtitle: "([^"]+)")?/g)].map(([,href,label,subtitle]) => ({href,label,subtitle}));
const safeLink = link => /^\/(?!\/)/.test(link) || /^https:\/\//i.test(link);
const graph = {
  '@context':'https://schema.org',
  '@graph': [
    { '@type':'Person', '@id':`${content.url}/#person`, name:content.name, jobTitle:content.jobTitle, url:content.url, description:content.bio, address:{'@type':'PostalAddress',addressLocality:'Kigali',addressCountry:'RW'}, knowsAbout:content.knowsAbout, sameAs:[content.github] },
    { '@type':'ProfessionalService', '@id':`${content.url}/#service`, name:`${content.name} — AI Website Development`, url:content.url, description:content.description, founder:{'@id':`${content.url}/#person`}, address:{'@type':'PostalAddress',addressLocality:'Kigali',addressCountry:'RW'}, areaServed:[{'@type':'City',name:'Kigali'},{'@type':'Country',name:'Rwanda'},'Worldwide (Remote)'], serviceType:content.services.map(service => service.label), hasOfferCatalog:{'@type':'OfferCatalog',name:'AI web development services',itemListElement:content.services.map(service => ({'@type':'Offer',itemOffered:{'@type':'Service',name:service.label,description:service.desc}}))} }
  ]
};
const metadata = `<!-- portfolio-discovery:head:start -->
    <title>${escape(content.title)}</title>
    <meta name="description" content="${escape(content.description)}" />
    <meta name="author" content="${escape(content.name)}" />
    <link rel="canonical" href="${content.url}/" />
    <meta property="og:title" content="${escape(content.title)}" />
    <meta property="og:description" content="${escape(content.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${content.url}/" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(content.title)}" />
    <meta name="twitter:description" content="${escape(content.description)}" />
    <script type="application/ld+json">${JSON.stringify(graph).replace(/</g,'\\u003c')}</script>
    <!-- portfolio-discovery:head:end -->`;
const fallback = `<noscript>
      <style>#root { display: none; }</style>
      <header id="top"><a href="#top">K9</a><nav aria-label="Main navigation"><ul><li><a href="#about">About</a></li><li><a href="#projects">Projects</a></li><li><a href="#contact">Contact</a></li><li><a href="/admin">Sign in</a></li></ul></nav></header>
      <main>
        <section aria-labelledby="portfolio-name"><p>Available for projects</p><h1 id="portfolio-name">${escape(content.name)}</h1><p>${escape(content.hero)}</p><p><a href="#projects">View Work</a> · <a href="#contact">Get in Touch</a></p></section>
        <section id="about" aria-labelledby="about-heading"><p>Who I Am</p><h2 id="about-heading">About Me</h2><p>${escape(content.bio)}</p><ul>${content.services.map(service => `<li><h3>${escape(service.label)}</h3><p>${escape(service.desc)}</p></li>`).join('')}</ul><h3>Tech Stack</h3><ul>${content.skills.map(skill => `<li>${escape(skill)}</li>`).join('')}</ul></section>
        <section id="projects" aria-labelledby="projects-heading"><p>Portfolio</p><h2 id="projects-heading">Selected Projects</h2>${projects.map(project => `<article><h3>${safeLink(project.link) ? `<a href="${escape(project.link)}">${escape(project.title)}</a>` : escape(project.title)}</h3><p>${escape(project.description)}</p><ul>${project.tags.map(tag => `<li>${escape(tag)}</li>`).join('')}</ul></article>`).join('')}</section>
        <section id="contact" aria-labelledby="contact-heading"><p>Get in Touch</p><h2 id="contact-heading">Let's Connect</h2><p>Have a project in mind or just want to chat? I'd love to hear from you.</p><ul>${socials.map(s => `<li><a href="${escape(s.href)}">${escape(s.label)}</a>${s.subtitle ? `<p>${escape(s.subtitle)}</p>` : ''}</li>`).join('')}</ul></section>
      </main>
      <footer><p>© 2026 ${escape(content.name)}. All rights reserved.</p><p>Built with React &amp; Tailwind</p></footer>
    </noscript>`;
let html = await read('index.html');
if (html.includes('<!-- portfolio-discovery:head:start -->')) {
  html = html.replace(/<!-- portfolio-discovery:head:start -->[\s\S]*?<!-- portfolio-discovery:head:end -->/, metadata);
} else {
  html = html.replace(/    <title>[\s\S]*?    <meta name="twitter:card"[^>]*\/>/, `    ${metadata}\n    <link rel="icon" type="image/png" href="/src/assets/logo-kc.png" />`);
}
html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, fallback);
await write('index.html',html);
const agents = ['*','GPTBot','Google-Extended','ClaudeBot','PerplexityBot','OAI-SearchBot','Bingbot','Googlebot','Twitterbot','facebookexternalhit'];
await write('public/robots.txt', agents.map(agent => `User-agent: ${agent}\nAllow: /`).join('\n\n')+`\n\nSitemap: ${content.url}/sitemap.xml\n`);
const appSource = await read('src/App.tsx');
const allowed = new Set([...appSource.matchAll(/<Route path="([^"]+)"/g)].map(([,path]) => path).filter(path => path.startsWith('/') && !/^\/(?:admin|reset-password|index|auth|login|signup|account|internal)(?:\/|$)/.test(path) && !path.includes(':')));
const routes = ['/', ...new Set(projects.map(project => project.link).filter(link => allowed.has(link)))];
// No page-specific modification timestamps exist: omit lastmod rather than claiming every build changes every page.
await write('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${content.url}${route}</loc><priority>${route === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
console.log(`Synchronized portfolio discovery for ${projects.length} active projects.`);
