import { render, screen, fireEvent } from '@testing-library/react';
import { ClientMediaGrid } from './ClientMediaGrid';

const photo = {
  id: 'm1',
  type: 'photo',
  src: 'rango.jpg',
  business: 'Rango do Bicho',
  person: 'Carla',
  service: 'Placa NFC',
};
const video = {
  id: 'm2',
  type: 'video',
  src: 'dri.mp4',
  poster: 'dri.jpg',
  duration: '0:42',
  business: 'Canecas da Dri',
  service: 'Sistema de estoque',
};

describe('ClientMediaGrid', () => {
  it('renders a photo with its business caption', () => {
    render(<ClientMediaGrid media={[photo]} />);
    expect(screen.getByRole('img')).toHaveAttribute('src', 'rango.jpg');
    expect(screen.getByText('Rango do Bicho')).toBeInTheDocument();
    expect(screen.getByText('Carla · Placa NFC')).toBeInTheDocument();
  });

  it('omits the person from the caption when there is none', () => {
    render(<ClientMediaGrid media={[{ ...photo, person: undefined }]} />);
    expect(screen.getByText('Placa NFC')).toBeInTheDocument();
    expect(screen.queryByText(/undefined/)).toBeNull();
  });

  it('loads the video only after the play button is clicked', () => {
    const { container } = render(<ClientMediaGrid media={[video]} />);
    expect(container.querySelector('video')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Assistir depoimento de Canecas da Dri' }));

    const player = container.querySelector('video');
    expect(player).not.toBeNull();
    expect(player).toHaveAttribute('controls');
    expect(player).toHaveAttribute('src', 'dri.mp4');
  });

  it('shows the play button without a broken image when the video has no poster', () => {
    render(<ClientMediaGrid media={[{ ...video, poster: undefined }]} />);
    expect(screen.getByRole('button', { name: /Assistir depoimento/ })).toBeInTheDocument();
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('labels videos with their duration', () => {
    render(<ClientMediaGrid media={[video, photo]} />);
    expect(screen.getByText('Depoimento · 0:42')).toBeInTheDocument();
    expect(screen.getByText('Foto')).toBeInTheDocument();
  });
});
