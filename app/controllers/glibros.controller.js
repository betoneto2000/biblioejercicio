// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Libro = db.libros;
const Op = db.Sequelize.Op;

// Create and Save a new Libro
exports.create = (req, res) => {
    // Validamos que dentro del request no venga vacio el titulo, de lo contrario returna error
    if (!req.body.titulo) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Libro, definiendo una variable con la estructura del request para luego solo ser enviada como parametro mas adelante.
    const libro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anioPublicacion: req.body.anioPublicacion,
        genero: req.body.genero,
        // utilizando ? nos ayuda a indicar que el parametro puede ser opcional dado que si no viene, le podemos asignar un valor default
        // un libro nuevo, por logica, entra disponible por defecto
        disponible: req.body.disponible !== undefined ? req.body.disponible : true
    };

    // Save a new Libro into the database
    Libro.create(libro)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Libro."
            });
        });
};

// Retrieve all Libros from the database.
exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    var condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Libro.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving libros."
            });
        });
};

// Find a single Libro with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Libro.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Libro with id=" + id
            });
        });
};

// Update a Libro by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Libro.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Libro with id=${id}. Maybe Libro was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Libro with id=" + id
            });
        });
};

// Delete a Libro with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos
    Libro.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Libro with id=${id}. El libro no fue encontrado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Libro with id=" + id
            });
        });
};

// Delete all Libros from the database.
exports.deleteAll = (req, res) => {
    Libro.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Libros were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all libros."
            });
        });
};