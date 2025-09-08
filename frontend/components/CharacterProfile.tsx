import { Character } from '../types';

interface Props {
  character: Character;
}

export default function CharacterProfile({ character }: Props) {
  return (
    <div className="border rounded-lg p-6 bg-white shadow-lg">
      <div className="flex flex-col items-center">
        <img
          src={character.image}
          alt={character.name}
          className="w-64 h-64 rounded-full object-cover mb-4"
        />
        <h2 className="text-2xl font-bold mb-2">{character.name}</h2>
        <div className="space-y-2 text-center">
          <p>
            <span className="font-semibold">Status:</span> {character.status}
          </p>
          <p>
            <span className="font-semibold">Species:</span> {character.species}
          </p>
          <p>
            <span className="font-semibold">Gender:</span> {character.gender}
          </p>
          <p>
            <span className="font-semibold">Origin:</span> {character.origin.name}
          </p>
          <p>
            <span className="font-semibold">Location:</span> {character.location.name}
          </p>
        </div>
      </div>
    </div>
  );
}