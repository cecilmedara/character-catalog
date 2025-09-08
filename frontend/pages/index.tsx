import { useState } from 'react';
import { GetServerSideProps } from 'next';
import CharacterList from '../components/CharacterList';
import CharacterProfile from '../components/CharacterProfile';
import { Character } from '../types';

interface Props {
  characters: {
    results: Character[];
    info: {
      count: number;
      pages: number;
      next: string | null;
      prev: string | null;
    };
  };
}

export default function Home({ characters: initialData }: Props) {
  const [page, setPage] = useState(1);
  const [characters, setCharacters] = useState(initialData);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchPage = async (newPage: number) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/characters?page=${newPage}`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setCharacters(data);
      setPage(newPage);
    } catch (error) {
      console.error('Error fetching characters:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Rick and Morty Characters</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <CharacterList
              characters={characters.results}
              onCharacterSelect={setSelectedCharacter}
            />
          )}
          <div className="flex justify-center mt-4 gap-2">
            <button
              onClick={() => fetchPage(page - 1)}
              disabled={page === 1 || isLoading}
              className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
            >
              Previous
            </button>
            <button
              onClick={() => fetchPage(page + 1)}
              disabled={!characters.info.next || isLoading}
              className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        </div>
        {selectedCharacter && (
          <CharacterProfile character={selectedCharacter} />
        )}
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    const characters = await response.json();

    return {
      props: {
        characters,
      },
    };
  } catch (error) {
    return {
      props: {
        characters: {
          results: [],
          info: {
            count: 0,
            pages: 0,
            next: null,
            prev: null,
          },
        },
      },
    };
  }
};