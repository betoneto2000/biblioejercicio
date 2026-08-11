module.exports = app => {
    const libros = require("../controllers/glibros.controller.js");
    var router = require("express").Router();
    // Create a new Libro
    router.post("/create/", libros.create);
    // Retrieve all Libro
    router.get("/", libros.findAll);
    // Retrieve a single Libro with id
    router.get("/:id", libros.findOne);
    // Update a Libro with id
    router.put("/update/:id", libros.update);
    // Delete a Libro with id
    router.delete("/delete/:id", libros.delete);
    // Delete all Libro
    router.delete("/delete/", libros.deleteAll);
    app.use("/api/libros", router);
};