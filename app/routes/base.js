import express from 'express';
import path from 'path';
import { list } from '../controllers/base.js';

const router = express.Router();

//Analiza la ruta y el protocolo y reacciona en consecuencia
router.get('/',function(req,res){
  res.sendFile(path.resolve('views/index.html'));
});
router.get('/list',list);

router.get('/login',function(req,res){
  res.render('login');
});

export default router;
