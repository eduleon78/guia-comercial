// routes/comercioRoutes.js
import express from 'express';
import comercioController from '../controllers/inicioController.js';
const router = express.Router();

router.get('/', comercioController.listarComercios);
router.get('/comercios/:id', comercioController.verComercio);

export default router;