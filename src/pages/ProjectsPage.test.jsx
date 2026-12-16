import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProjectsPage } from './ProjectsPage';
import { projects } from '../data/content';

describe('ProjectsPage', () => {
  it('shows every project as a plaque with its title', () => {
    render(<ProjectsPage />);
    const list = screen.getByRole('list', { name: 'Projetos' });
    expect(within(list).getAllByRole('article')).toHaveLength(projects.length);
    projects.forEach((project) => {
      expect(within(list).getByRole('heading', { level: 2, name: project.title })).toBeInTheDocument();
    });
  });

  it('filters by category and goes back to all', async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);
    const filter = screen.getByRole('group', { name: 'Filtrar por categoria' });
    const landing = projects.filter((project) => project.category === 'Landing page');

    await user.click(within(filter).getByRole('button', { name: /Landing page/ }));
    expect(within(filter).getByRole('button', { name: /Landing page/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(landing.length);

    await user.click(within(filter).getByRole('button', { name: /Todos/ }));
    expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  });

  it('ends pointing to the contact form', () => {
    render(<ProjectsPage />);
    expect(screen.getByRole('link', { name: /Deixar meus dados/ })).toHaveAttribute('href', '/#contato');
  });
});
