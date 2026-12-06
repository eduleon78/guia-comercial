import * as Comercio from '../models/comercio.js';

export async function listarComercios(req, res) {
  try {
    const q = (req.query.q || '').trim();
    const ramo = (req.query.ramo || '').trim();

    const [comercios, ramos] = await Promise.all([
      Comercio.buscarComercios({ q, ramo }),
      Comercio.obtenerRamos()
    ]);

    res.render('index', {
      comercios,
      ramos,
      filtros: { q, ramo }
    });
  } catch (error) {
    console.error('DETALLE DEL ERROR:', error);
    res.status(500).send('Error al cargar el listado de comercios');
  }
}

async function verComercio(req, res) {
  try {
    const comercio = await Comercio.obtenerPorId(req.params.id);
    if (!comercio) {
      return res.status(404).send('Comercio no encontrado');
    }
    res.render('detalle', { comercio });
  } catch (error) {
    console.error('DETALLE DEL ERROR:', error);
    res.status(500).send('Error al cargar el comercio');
  }
}

export default { listarComercios, verComercio };