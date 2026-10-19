import express from 'express';
import { list } from '../controllers/base.js';

const router = express.Router();

//Analiza la ruta y el protocolo y reacciona en consecuencia
router.get('/',function(req,res){
  res.render('index');
});
router.get('/list', list);

export default router;