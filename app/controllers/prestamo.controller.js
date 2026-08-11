const db = require("../models");
const Prestamo = db.prestamos;
const Libro = db.libros;
const Estudiante = db.estudiantes;

// Crear un préstamo (asignar un libro a un estudiante)
exports.create = (req, res) => {
    const { libroId, estudianteId } = req.body;

    if (!libroId || !estudianteId) {
        res.status(400).send({ message: "libroId y estudianteId son obligatorios!" });
        return;
    }

    // Primero buscamos el libro, para validar que exista y que esté disponible
    Libro.findByPk(libroId)
        .then(libro => {
            if (!libro) {
                res.status(404).send({ message: `No existe un libro con id=${libroId}` });
                return;
            }

            // Regla de negocio: no permitir prestar un libro que ya está prestado
            if (!libro.disponible) {
                res.status(400).send({ message: "Este libro no está disponible, ya fue prestado." });
                return;
            }

            const nuevoPrestamo = {
                libroId: libroId,
                estudianteId: estudianteId,
                fechaPrestamo: req.body.fechaPrestamo || new Date(),
                fechaDevolucion: null
            };

            Prestamo.create(nuevoPrestamo)
                .then(data => {
                    // Marcamos el libro como no disponible, ya que se acaba de prestar
                    libro.disponible = false;
                    libro.save();

                    res.send(data);
                })
                .catch(err => {
                    res.status(500).send({
                        message: err.message || "Error al crear el préstamo."
                    });
                });
        })
        .catch(err => {
            res.status(500).send({ message: "Error buscando el libro con id=" + libroId });
        });
};

// Listar todos los préstamos
exports.findAll = (req, res) => {
    Prestamo.findAll()
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({ message: err.message || "Error obteniendo los préstamos." });
        });
};

// Buscar un préstamo por id
exports.findOne = (req, res) => {
    const id = req.params.id;
    Prestamo.findByPk(id)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({ message: "Error obteniendo el préstamo con id=" + id });
        });
};

// Marcar un préstamo como devuelto (PUT /prestamos/:id con fechaDevolucion)
exports.update = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(prestamo => {
            if (!prestamo) {
                res.status(404).send({ message: `No existe un préstamo con id=${id}` });
                return;
            }

            prestamo.fechaDevolucion = req.body.fechaDevolucion || new Date();

            prestamo.save()
                .then(() => {
                    // Al devolver el libro, lo regresamos a estado disponible
                    Libro.findByPk(prestamo.libroId).then(libro => {
                        if (libro) {
                            libro.disponible = true;
                            libro.save();
                        }
                        res.send({ message: "Préstamo actualizado, libro marcado como devuelto." });
                    });
                })
                .catch(err => {
                    res.status(500).send({ message: "Error actualizando el préstamo con id=" + id });
                });
        })
        .catch(err => {
            res.status(500).send({ message: "Error buscando el préstamo con id=" + id });
        });
};

// Listar los préstamos de un estudiante específico (usado en GET /estudiantes/:id/prestamos)
exports.findByEstudiante = (req, res) => {
    const estudianteId = req.params.id;

    Prestamo.findAll({
        where: { estudianteId: estudianteId },
        include: [{ model: Libro }]  // trae tambien la info del libro relacionado, no solo el libroId
    })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: "Error obteniendo préstamos del estudiante con id=" + estudianteId
            });
        });
};