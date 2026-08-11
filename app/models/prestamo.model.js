//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
        fechaPrestamo: {
            type: Sequelize.DATE
        },
        // nullable: true porque un prestamo activo (no devuelto) no tiene fecha de devolucion todavia
        fechaDevolucion: {
            type: Sequelize.DATE,
            allowNull: true
        }
    });
    return Prestamo;
};