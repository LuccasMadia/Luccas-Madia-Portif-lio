import { about, services, projects, skills, socials, clientMedia, googleReviews } from './content';

describe('content data', () => {
  it('exports client media and manually kept Google reviews', () => {
    expect(Array.isArray(clientMedia)).toBe(true);
    expect(googleReviews.profileUrl).toBe('https://share.google/y5GVilCadsr4iO1fs');
    expect(googleReviews.writeReviewUrl).toBe('https://g.page/r/CdRYSnNP5nGoEBM/review');
    googleReviews.items.forEach((item) => {
      expect(item.date).toMatch(/^\d{4}-\d{2}$/);
    });
  });

  it('exports a well-formed about object', () => {
    expect(about).toMatchObject({
      name: expect.any(String),
      role: expect.any(String),
      tagline: expect.any(String),
      bio: expect.any(String),
      projectsDelivered: expect.any(Number),
    });
  });

  it('exports non-empty services with required fields', () => {
    expect(services.length).toBeGreaterThan(0);
    services.forEach((service) => {
      expect(service).toMatchObject({
        id: expect.any(String),
        title: expect.any(String),
        description: expect.any(String),
        icon: expect.any(String),
      });
    });
  });

  it('exports non-empty projects with a stack array', () => {
    expect(projects.length).toBeGreaterThan(0);
    projects.forEach((project) => {
      expect(project).toMatchObject({
        id: expect.any(String),
        title: expect.any(String),
        description: expect.any(String),
      });
      expect(Array.isArray(project.stack)).toBe(true);
      expect(project.stack.length).toBeGreaterThan(0);
    });
  });

  it('mostra a Divinity na página inicial, com vídeo, capa e link do site', () => {
    const divinity = projects.slice(0, 5).find((project) => project.title === 'Divinity');
    expect(divinity).toMatchObject({
      category: 'E-commerce',
      liveUrl: 'https://divinity-catalogo.vercel.app/',
      video: expect.stringContaining('divinity-demo'),
      poster: expect.stringContaining('divinity-poster'),
    });
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
  });

  it('exports non-empty skill categories with items', () => {
    expect(skills.length).toBeGreaterThan(0);
    skills.forEach((group) => {
      expect(group.category).toEqual(expect.any(String));
      expect(group.items.length).toBeGreaterThan(0);
      group.items.forEach((item) => {
        expect(item).toMatchObject({ name: expect.any(String), icon: expect.any(String) });
      });
    });
  });

  it('exports all three social links', () => {
    expect(socials).toMatchObject({
      whatsapp: expect.any(String),
      linkedin: expect.any(String),
      github: expect.any(String),
    });
  });
});
