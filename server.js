//Corazón de Express

// Importar el módulo de Express
import express from "express";


// Crear una instancia de la aplicación Express
const app = express();

// Middleware para poder procesar datos en formato JSON
app.use(express.json());

// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
res.send("🚀 Servidor Express funcionando correctamente");
});

app.get("/hola", (req, res) => {
res.send("Patata soy Nico!!");
});

// Respuesta con JSON
/*app.get('/usuario', (req, res) => {
    const usuario = { id: 1, nombre: 'Carlos', rol: 'admin' };
    res.json(usuario);
});*/

app.get('/usuario/:id', (req, res) => {
    const id=req.params.id;
    const usuario = { id: 1, nombre: 'Carlos', rol: 'admin' };
    res.json(usuario);
});

app.get('/usuario', (req, res) => {
    const apellido = req.query.apellido;
    const edad= req.query.edad;
    const usuario = { id: 1, nombre: 'Carlos', rol: 'admin' };
    res.json(usuario);
});



// Definir el puerto donde escuchará el servidor
const PORT = 3000;

// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});