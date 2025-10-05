

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const contsFuncs = require('./dataFunctions.js');

const app = express();
const PORT = 3000;

// Motor de plantillas hbs
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Middlewares
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/', async (req, res, next) => {
    try {
        const contactos = await contsFuncs.leerContactos();
        res.render('index', { layout: 'layouts/main', contactos });
    } catch (err) { next(err); }
});


app.get('/nuevo', (req, res) => {
    res.render('nuevo', { layout: 'layouts/main' });
});


app.post('/nuevo', async (req, res, next) => {
    try {
        const { nombre, telefono, email } = req.body;
        if (!nombre || !telefono || !email) {
            return res.status(400).render('nuevo', { error: 'Todos los campos son obligatorios', form: req.body});
        }
        // Validaciones
        const nombreValido = /^[A-Za-zÀ-ÿ\s]{3,50}$/.test(nombre);
        const telefonoValido = /^[0-9]{8,15}$/.test(telefono);
        const emailValido = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email);
        if (!nombreValido || !telefonoValido || !emailValido) {
            
        if (!nombreValido) mensaje += 'Nombre debe tener solo letras y espacios (3-50). ';
        if (!telefonoValido) mensaje += 'Teléfono solo números (8-15 dígitos). ';
        if (!emailValido) mensaje += 'Email inválido.';

            return res.render('nuevo', {
                error: mensaje,
                form: { nombre, telefono, email },
                layout: 'layouts/main'
            });
        }


        await contsFuncs.agregarContacto({ nombre, telefono, email });
        res.redirect('/');
    } catch (err) { next(err); }
});


app.get('/editar/:id', async (req, res, next) => {
    try {
        const contactos = await contsFuncs.leerContactos();
        const contacto = contactos.find(c => c.id === req.params.id);
        if (!contacto) return res.status(404).render('404', { message: 'Contacto no encontrado' });
        res.render('editar', { contacto, layout: 'layouts/main' });
    } catch (err) { next(err); }
});


app.post('/editar/:id', async (req, res, next) => {
    try {
        const { nombre, telefono, email } = req.body;
        if (!nombre || !telefono || !email) {
            return res.status(400).render('nuevo', { error: 'Todos los campos son obligatorios', form: req.body});
        }

        // Validaciones
        const nombreValido = /^[A-Za-zÀ-ÿ\s]{3,50}$/.test(nombre);
        const telefonoValido = /^[0-9]{8,15}$/.test(telefono);
        const emailValido = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email);
        if (!nombreValido || !telefonoValido || !emailValido) {
            
        if (!nombreValido) mensaje += 'Nombre debe tener solo letras y espacios (3-50). ';
        if (!telefonoValido) mensaje += 'Teléfono solo números (8-15 dígitos). ';
        if (!emailValido) mensaje += 'Email inválido.';

        return res.render('nuevo', {
                error: mensaje,
                form: { nombre, telefono, email },
                layout: 'layouts/main'
            });
        }


        await contsFuncs.actualizarContacto(req.params.id, { nombre, telefono, email });
        res.redirect('/');
    } catch (err) { next(err); }
});


app.post('/eliminar/:id', async (req, res, next) => {
    try {
        await contsFuncs.eliminarContacto(req.params.id);
        res.redirect('/');
    } catch (err) { next(err); }
});


// Middleware para 404 simple
app.use((req, res) => {
    res.status(404).render('404', { message: 'Página no encontrada' });
});


// Middleware de manejo de errores
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('error', { message: 'Ocurrió un error en el servidor', error: err.message });
});


app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));