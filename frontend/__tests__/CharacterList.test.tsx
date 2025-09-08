import { render, screen, fireEvent } from '@testing-library/react';
import CharacterList from '../components/CharacterList';

describe('CharacterList', () => {
  const mockCharacters = [
    {
      id: 1,
      name: 'Rick Sanchez',
      species: 'Human',
      image: 'rick.jpg',
      status: 'Alive',
      type: '',
      gender: 'Male',
      origin: { name: 'Earth', url: '' },
      location: { name: 'Earth', url: '' },
    }
  ];

  it('renders characters correctly', () => {
    const mockSelect = jest.fn();
    render(<CharacterList characters={mockCharacters} onCharacterSelect={mockSelect} />);
    
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
  });

  it('calls onCharacterSelect when clicking a character', () => {
    const mockSelect = jest.fn();
    render(<CharacterList characters={mockCharacters} onCharacterSelect={mockSelect} />);
    
    fireEvent.click(screen.getByText('Rick Sanchez'));
    expect(mockSelect).toHaveBeenCalledWith(mockCharacters[0]);
  });
});