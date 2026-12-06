import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '..', 'db', 'negocio.json');

export async function obtenerTodos() {
  const data = await fs.readFile(dbPath, 'utf-8');
  return JSON.parse(data);
}

export async function obtenerPorId(id) {
  const comercios = await obtenerTodos();
  return comercios.find((item) => String(item.id) === String(id));
}

export async function obtenerRamos() {
  const comercios = await obtenerTodos();
  const ramos = comercios.map((item) => item.ramo).filter(Boolean);
  return [...new Set(ramos)].sort((a, b) => a.localeCompare(b, 'es'));
}

export async function buscarComercios({ q = '', ramo = '' } = {}) {
  const comercios = await obtenerTodos();
  const texto = q.trim().toLowerCase();
  const ramoFiltro = ramo.trim().toLowerCase();

  return comercios.filter((item) => {
    const coincideRamo =
      !ramoFiltro || String(item.ramo || '').toLowerCase() === ramoFiltro;

    const coincideTexto =
      !texto ||
      String(item.nombre || '').toLowerCase().includes(texto) ||
      String(item.ramo || '').toLowerCase().includes(texto) ||
      String(item.direccion || '').toLowerCase().includes(texto);

    return coincideRamo && coincideTexto;
  });
}

export async function crearComercio(datos) {
  const comercios = await obtenerTodos();
  const maxId = comercios.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);

  const nuevoComercio = {
    id: maxId + 1,
    nombre: datos.nombre.trim(),
    ramo: datos.ramo.trim(),
    telefono: datos.telefono.trim(),
    direccion: datos.direccion.trim()
  };

  comercios.push(nuevoComercio);
  await fs.writeFile(dbPath, JSON.stringify(comercios, null, 2), 'utf-8');
  return nuevoComercio;
}

export default {
  obtenerTodos,
  obtenerPorId,
  obtenerRamos,
  buscarComercios,
  crearComercio
};