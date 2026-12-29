// Rendering functions for .astro files - avoids esbuild mangler issues with inline JS expressions

export function renderSocialsList(socials: any[]): any[] {
  return socials.map((s) => ({key: s.handle, handle: s.handle, url: s.url, label: s.label}));
}

export function renderColumnsList(columns: any[]): any[] {
  return columns.map((col) => ({key: col.title, title: col.title, items: col.items, paths: col.paths}));
}

export function renderLegalList(legal: any[]): any[] {
  return legal.map((link) => ({key: link.path, path: link.path, url: link.url, label: link.label}));
}

export function renderReasonsList(reasons: any[]): any[] {
  return reasons.map((reason) => ({key: reason.title, title: reason.title, description: reason.description}));
}

export function renderFaqsList(faqs: any[]): any[] {
  return faqs.map((item) => ({key: item.q, q: item.q, a: item.a}));
}

export function renderServicesList(services: any[]): any[] {
  return services.map((service) => ({key: service.title, title: service.title, description: service.description}));
}

export function renderProjectsList(projects: any[]): any[] {
  return projects.slice(0, 2).map((project) => ({key: project.id, title: project.title}));
}

export function renderPlansList(plans: any[]): any[] {
  return plans.map((plan) => ({key: plan.title, title: plan.title, price: plan.price, description: plan.description}));
}

export function renderFeaturesList(features: any[]): any[] {
  return features.map((item) => ({key: item, title: item}));
}

export function renderPathsList(paths: any[]): any[] {
  return paths.map((path) => ({key: path, path: path}));
}

export function renderProjectStack(stack: any[]): any[] {
  return stack.map((item) => ({key: item, title: item}));
}

export function getProjectsSorted(projects: any[]) {
  return projects.sort((a, b) => a.data.order - b.data.order);
}

// Helper to find project by slug - avoids mangler issues with arrow functions in frontmatter
export async function getProjectBySlug(slug: string) {
  const all = await import('astro:content').then(m => m.getCollection<"projects">("projects"));
  return all.find((p) => p.id === slug);
}

// Navigation rendering helpers - avoids mangler issues with arrow functions
export function renderPrimaryNavLinksList(navItems: any[]) {
  return navItems.map((item) => ({key: item.href, href: item.href, label: item.label, active: false}));
}

export function renderMobileNavLinksList(navItems: any[]) {
  return navItems.map((item) => ({key: item.href, href: item.href, label: item.label, active: false}));
}

