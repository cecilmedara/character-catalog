import { createMocks } from 'node-mocks-http';
import handleCharacter from '../../pages/api/characters/create';

describe('/api/characters/create', () => {
  it('creates a new character', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        name: 'Test Character',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        image: 'https://test.com/image.jpg',
        origin: { name: 'Earth', url: '' },
        location: { name: 'Earth', url: '' },
      },
    });

    await handleCharacter(req, res);

    expect(res._getStatusCode()).toBe(201);
    const data = JSON.parse(res._getData());
    expect(data.name).toBe('Test Character');
  });
});