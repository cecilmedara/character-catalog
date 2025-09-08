import type { NextApiRequest, NextApiResponse } from 'next';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, status, species, type, gender, image, origin, location } = req.body;

    const result = await pool.query(
      `INSERT INTO characters 
       (name, status, species, type, gender, image, origin, location) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [name, status, species, type, gender, image, JSON.stringify(origin), JSON.stringify(location)]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating character:', error);
    res.status(500).json({ message: 'Error creating character' });
  }
}