module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();

    // Crear un préstamo (asignar libro a estudiante)
    router.post("/create/", prestamos.create);
    // Listar todos los préstamos
    router.get("/", prestamos.findAll);
    // Buscar un préstamo por id
    router.get("/:id", prestamos.findOne);
    // Marcar un préstamo como devuelto
    router.put("/update/:id", prestamos.update);

    app.use("/api/prestamos", router);
};