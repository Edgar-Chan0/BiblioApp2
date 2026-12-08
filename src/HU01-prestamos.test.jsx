import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('HU-01 Préstamos activos de Ana', () => {
  it('muestra los préstamos activos de Ana y no los de Bruno', () => {
    render(<App hoy="2026-03-01" />);

    expect(screen.getByText('Ingeniería de Software')).toBeInTheDocument();
    expect(screen.getByText('Redes de Computadoras')).toBeInTheDocument();
    expect(screen.getByText('Clean Code')).toBeInTheDocument();
    expect(screen.queryByText('Scrum')).not.toBeInTheDocument();
  });
});