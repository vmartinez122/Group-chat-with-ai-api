import express from 'express';
import { consultarGroq } from '../groq.js';

const router = express.Router();

router.post('/', async (req, res) => {
console.log('Petición a /groq:', req.body.pregunta);
  try {
    const respuesta = await consultarGroq(req.body.pregunta);
    console.log(respuesta);
    res.json({ respuesta });
  } catch (error) {
    console.error('Error al consultar Groq:', error);
    res.status(500).json({ error: 'No se pudo consultar Groq' });
  }
});

export default router;