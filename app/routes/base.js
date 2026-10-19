import express from 'express';
import { list } from '../controllers/base.js';

const router = express.Router();

router.get('/', function (req, res) {
  res.render('index');
});
router.get('/list', list);

export default router;