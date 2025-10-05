

const fs = require('fs').promises;
const path = require('path');
const FILE = path.join(__dirname, 'contactos.txt');


async function leerContactos() {
    try {
        const raw = await fs.readFile(FILE, 'utf8');
        const arr = raw.trim() === '' ? [] : JSON.parse(raw);
        return arr;
    } catch (err) {
        if (err.code === 'ENOENT') return [];
        throw err;
    }
}


async function guardarContactos(contactos) {
    await fs.writeFile(FILE, JSON.stringify(contactos, null, 2), 'utf8');
}


async function agregarContacto(contacto) {
    const contactos = await leerContactos();
    const newId = contactos.length > 0 ? contactos[contactos.length - 1].id + 1 : 1;
    contactos.push({ id: newId, ...contacto });
    await guardarContactos(contactos);
}


async function actualizarContacto(id, newData) {
    const contactos = await leerContactos();
    const idx = contactos.findIndex(c => c.id === parseInt(id));
    if (idx === -1) throw new Error('Contacto no encontrado');
    contactos[idx] = { ...contactos[idx], ...newData };
    await guardarContactos(contactos);
}


async function eliminarContacto(id) {
    const contactos = await leerContactos();
    const filtered = contactos.filter(c => c.id !== id);
    await guardarContactos(filtered);
}


module.exports = { leerContactos, guardarContactos, agregarContacto, actualizarContacto, eliminarContacto };