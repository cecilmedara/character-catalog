import { Character } from '../types';

interface Props {
  characters: Character[];
  onCharacterSelect: (character: Character) => void;
}

export default function CharacterList({ characters, onCharacterSelect }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {characters.map(character => (
        <div
          key={character.id}
          className="border rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onCharacterSelect(character)}
        >
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-48 object-cover rounded"
          />
          <h2 className="text-xl font-semibold mt-2">{character.name}</h2>
          <p className="text-gray-600">{character.species}</p>
        </div>
      ))}
    </div>
  );
}