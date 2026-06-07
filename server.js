const bcrypt = require("bcrypt");

const usuarioSistema = "admin-jugueria";
const passwordHash =
"$2b$10$.AHkoe1csj1qqrJp4IoRO.BHzJwGdg.QYOGKaTcVCMceGlDjg3M0S";

const express = require("express");
const sql = require("mssql/msnodesqlv8");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const config = {
    connectionString:
        "Driver={ODBC Driver 18 for SQL Server};Server=JUAN-LAPTOP\\SQLEXPRESS;Database=JugueriaMary;Trusted_Connection=Yes;TrustServerCertificate=Yes;"
};

// CONEXIÓN
sql.connect(config)
    .then(() => console.log("SQL conectado correctamente"))
    .catch(err => console.log(err));

/* =========================
PRODUCTOS (INDEX)
========================= */

// OBTENER PRODUCTOS
app.get("/productos", async (req, res) => {
    try {
        const result = await sql.query("SELECT * FROM Productos");
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// AGREGAR PRODUCTO (CORREGIDO)
app.post("/agregar-producto", async (req, res) => {
    try {
        const { nombre, cantidad, precio, estado } = req.body;

        await sql.query`
            INSERT INTO Productos (nombre, cantidad, precio, estado)
            VALUES (${nombre}, ${cantidad}, ${precio}, ${estado})
        `;

        res.json({ ok: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ELIMINAR PRODUCTO
app.delete("/eliminar-producto/:id", async (req, res) => {
    try {

        await sql.query`
            DELETE FROM Productos WHERE id = ${req.params.id}
        `;

        res.json({ ok: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* =========================
INVENTARIO (INDEPENDIENTE)
========================= */

// OBTENER INVENTARIO
app.get("/inventario", async (req, res) => {
    try {
        const result = await sql.query("SELECT * FROM Inventario");
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// AGREGAR INVENTARIO
app.post("/agregar-inventario", async (req, res) => {
    try {

        const { nombre, categoria, cantidad, precio, estado } = req.body;

        await sql.query`
            INSERT INTO Inventario (nombre, categoria, cantidad, precio, estado)
            VALUES (${nombre}, ${categoria}, ${cantidad}, ${precio}, ${estado})
        `;

        res.json({ ok: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ELIMINAR INVENTARIO
app.delete("/eliminar-inventario/:id", async (req, res) => {
    try {

        await sql.query`
            DELETE FROM Inventario WHERE id = ${req.params.id}
        `;

        res.json({ ok: true });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/* =========================
LOGIN
========================= */
app.post("/login", async (req, res) => {

    try {

        const { usuario, password } = req.body;

        console.log("Usuario:", usuario);
        console.log("Password:", password);

        const result = await sql.query`
            SELECT *
            FROM Usuarios
            WHERE usuario = ${usuario}
        `;

        if(result.recordset.length === 0){
            return res.status(401).json({
                ok:false,
                mensaje:"Usuario no encontrado"
            });
        }

        const usuarioBD = result.recordset[0];

        const valido = await bcrypt.compare(
            password,
            usuarioBD.password_hash
        );

        console.log("Coincide:", valido);

        if(!valido){
            return res.status(401).json({
                ok:false,
                mensaje:"Contraseña incorrecta"
            });
        }

        res.json({
            ok:true,
            mensaje:"Bienvenido"
        });

    } catch(error){

        console.log(error);

        res.status(500).json({
            ok:false,
            error:error.message
        });
    }
});


/* =========================
SERVER
========================= */
app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});


