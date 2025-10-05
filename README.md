# Gestión de Contactos - Node.js & Express

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Descripción

Esta es una **aplicación web para gestionar contactos**, desarrollada con **Node.js** y **Express**. Permite:

- Listar contactos existentes.
- Agregar nuevos contactos.
- Editar contactos existentes.
- Eliminar contactos.
- Validar datos de nombre, teléfono y correo electrónico.
- Guardar los contactos en un archivo de texto plano (`contactos.txt`).

El proyecto utiliza **Handlebars (hbs)** como motor de plantillas y está diseñado con un layout y formularios estilizados con CSS.

---

## Tecnologías utilizadas

- Node.js
- Express
- Handlebars (hbs)
- HTML5 / CSS3
- Archivos de texto plano para persistencia

---

## Instalación

1. Clona este repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

2. Ingresa a la carpeta del proyecto:

```bash
cd nombre-del-proyecto
```

3. Instala las dependencias:

```bash
npm install
```

---

## Estructura del proyecto

```
/project
├─ app.js               # Archivo principal del servidor
├─ contactos.txt        # Archivo de datos de contactos
├─ package.json
├─ /views
│   ├─ layouts/
│   │   └─ main.hbs
│   ├─ partials/
│   │   └─ header.hbs
│   ├─ index.hbs
│   ├─ nuevo.hbs
│   ├─ editar.hbs
│   └─ 404.hbs
├─ /public
│   └─ styles.css       # Estilos de la aplicación
```

---

## Uso

1. Inicia el servidor:

```bash
node app.js
```

2. Abre tu navegador en:

```
http://localhost:8080
```

3. Funcionalidades:

- **Inicio**: Muestra la lista de contactos.
- **Nuevo contacto**: Formulario para agregar un contacto nuevo con validación de datos.
- **Editar contacto**: Modifica los datos de un contacto existente.
- **Eliminar contacto**: Elimina un contacto de la lista.

---

## Validaciones

- **Nombre**: solo letras y espacios, 3 a 50 caracteres.
- **Teléfono**: solo números, 8 a 15 dígitos.
- **Email**: formato de correo válido.

Estas validaciones se aplican **en el cliente (HTML5)** y **en el servidor (Node.js)** para garantizar integridad de los datos.

---

## Personalización

- **Estilos**: Edita `public/styles.css` para cambiar colores, tipografía o diseño.
- **Layouts y vistas**: Modifica `views/layouts/main.hbs` y `views/partials/header.hbs` para cambiar el header o el diseño global.

---

## Manejo de errores

- Si un contacto no existe al editar o eliminar, se muestra una vista `404.hbs` con mensaje de error amigable.
- Si ocurre un error de lectura o escritura en el archivo `contactos.txt`, el middleware de errores captura la excepción y evita que la aplicación se caiga.

---

## Licencia

Este proyecto está bajo la licencia **MIT**.

