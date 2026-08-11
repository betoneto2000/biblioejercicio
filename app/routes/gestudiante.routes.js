module.exports = app => {
    const estudiantes = require("../controllers/gestudiante.controller.js");
    const prestamos = require("../controllers/prestamo.controller.js"); 
    var router = require("express").Router();
    // Create a new Estudiante
    router.post("/create/", estudiantes.create);
    // Retrieve all Estudiante
    router.get("/", estudiantes.findAll);
    // Retrieve a single Estudiante with id
    router.get("/:id", estudiantes.findOne);
    router.get("/:id/prestamos", prestamos.findByEstudiante); 
    // Update a Estudiante with id
    router.put("/update/:id", estudiantes.update);
    // Delete a Estudiante with id
    router.delete("/delete/:id", estudiantes.delete);
    // Delete all Estudiante
    router.delete("/delete/", estudiantes.deleteAll);
    app.use("/api/estudiantes", router);
};