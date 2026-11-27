import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const app = path.join(root, 'app');
const components = path.join(root, 'components');
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx?|css|mjs)$/.test(entry.name)) files.push(full);
  }
}
walk(app); walk(components);
const source = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const requiredRoutes = ['features','how-it-works','solutions','contact','booking','search','login','get-started'];
for (const route of requiredRoutes) {
  assert.ok(fs.existsSync(path.join(app, route, 'page.tsx')), `Missing route /${route}`);
}
assert.ok(fs.existsSync(path.join(app, 'not-found.tsx')), 'Missing custom 404 page');
assert.ok(fs.existsSync(path.join(app, 'sitemap.ts')), 'Missing sitemap route');
assert.ok(fs.existsSync(path.join(app, 'robots.ts')), 'Missing robots route');
assert.ok(fs.existsSync(path.join(root, 'lib/seo.ts')), 'Missing shared SEO metadata helper');
const seoHelper = fs.readFileSync(path.join(root, 'lib/seo.ts'), 'utf8');
assert.match(seoHelper, /canonical:/, 'Canonical URL support missing');
assert.match(seoHelper, /openGraph:/, 'Open Graph metadata missing');
assert.match(seoHelper, /twitter:/, 'Twitter metadata missing');
for (const route of ['', ...requiredRoutes]) {
  const pageFile = path.join(app, route, 'page.tsx');
  if (fs.existsSync(pageFile)) assert.match(fs.readFileSync(pageFile, 'utf8'), /pageMetadata\(/, `Page metadata missing: /${route}`);
}
const literalRoutes = [...source.matchAll(/(?:href|action)=\"(\/[^\"?#]*)\"/g)].map((match) => match[1]);
for (const route of literalRoutes) {
  if (route === '/') continue;
  const segments = route.split('/').filter(Boolean);
  const routeFile = path.join(app, ...segments, 'page.tsx');
  assert.ok(fs.existsSync(routeFile), `Broken internal route: ${route}`);
}

assert.ok(fs.existsSync(path.join(app, 'api/contact/route.ts')), 'Missing contact API');
assert.ok(fs.existsSync(path.join(app, 'api/booking/route.ts')), 'Missing booking API');
assert.ok(fs.existsSync(path.join(app, 'api/newsletter/route.ts')), 'Missing newsletter API');
assert.match(source, /aria-current="page"/, 'Active navigation state missing');
assert.match(source, /aria-expanded=\{menuOpen\}/, 'Accessible menu state missing');
assert.match(source, /Escape/, 'Escape key menu support missing');
assert.match(source, /prefers-reduced-motion/, 'Reduced motion support missing');
assert.match(source, /focus-visible/, 'Visible focus styles missing');
assert.match(source, /#main-content/, 'Skip-to-content target missing');
assert.match(source, /role="status"/, 'Accessible form status missing');
for (const route of ['contact','booking','newsletter']) {
  const api = fs.readFileSync(path.join(app, 'api', route, 'route.ts'), 'utf8');
  assert.match(api, /safeParse/, `${route} API lacks server-side validation`);
  assert.match(api, /\$1/, `${route} API lacks parameterized SQL`);
  assert.match(api, /parsed\.data\.website/, `${route} API lacks honeypot handling`);
  assert.doesNotMatch(api, /parsed\.data\.website\)\s*return\s+NextResponse\.json\(\{\s*ok:\s*true/, `${route} honeypot must not report fake success`);
}
const envExample = fs.readFileSync(path.join(root, '.env.example'), 'utf8');
assert.match(envExample, /USERNAME:PASSWORD@HOST/, '.env.example should contain placeholders only');
assert.doesNotMatch(envExample, /sk_live_[A-Za-z0-9]+|AIza[0-9A-Za-z_-]{20,}/, 'Possible API secret in env example');
const trackedEnv = fs.readdirSync(root).filter((name) => /^\.env(?!\.example$)/.test(name));
assert.equal(trackedEnv.length, 0, 'Unexpected real .env file in project root');
console.log(`QA smoke checks passed: ${requiredRoutes.length} routes, 404, APIs, accessibility hooks, form safeguards, and placeholder-only environment example, SEO metadata, sitemap and robots routes.`);
