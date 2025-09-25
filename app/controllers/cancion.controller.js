const db = require('../models')
const Cancion = db.canciones
const Op = db.Sequelize.Op

// CREATE
exports.create = (req, res) => {
    if (!req.body.nombre || !req.body.artista || !req.body.extension) {
        res.status(400).send({
            message: 'El contenido no puede estar vacio!',
        })
        return
    }

    const cancion = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracionSeg: req.body.duracionSeg,
        extension: req.body.extension, // 'mp3' | 'wav' | 'flac'
        album: req.body.album,
        anioLanzamiento: req.body.anioLanzamiento,
        estado: req.body.estado ? req.body.estado : false, // si usas findAllStatus, agrega este campo en el modelo
    }

    Cancion.create(cancion)
        .then(data => { res.send(data) })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al crear la Cancion.',
            })
        })
}

// FIND ALL (con búsqueda opcional por nombre)
exports.findAll = (req, res) => {
    const nombre = req.query.nombre
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null

    Cancion.findAll({ where: condition })
        .then(data => { res.send(data) })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al recuperar las Canciones.',
            })
        })
}

// FIND ONE
exports.findOne = (req, res) => {
    const id = req.params.id

    Cancion.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar la Cancion con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al recuperar la Cancion.',
            })
        })
}

// UPDATE
exports.update = (req, res) => {
    const id = req.params.id

    Cancion.update(req.body, { where: { id: id } })
        .then(num => {
            // En Sequelize v6, update devuelve [numFilas]
            const updated = Array.isArray(num) ? num[0] : num
            if (updated == 1) {
                res.send({ message: 'Cancion actualizada exitosamente.' })
            } else {
                res.send({ message: `No se pudo actualizar la Cancion con id=${id}.` })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al actualizar la Cancion con id=' + id,
            })
        })
}

// DELETE
exports.delete = (req, res) => {
    const id = req.params.id

    Cancion.destroy({ where: { id: id } })
        .then(num => {
            if (num === 1) {
                res.send({ message: 'Cancion eliminada exitosamente.' })
            } else {
                res.send({ message: `No se pudo eliminar la Cancion con id=${id}.` })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al eliminar la Cancion.',
            })
        })
}

// DELETE ALL
exports.deleteAll = (req, res) => {
    Cancion.destroy({ where: {}, truncate: false })
        .then(nums => {
            res.send({ message: `${nums} Canciones fueron eliminadas exitosamente!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al eliminar las Canciones.',
            })
        })
}

// FIND ALL STATUS (opcional)
exports.findAllStatus = (req, res) => {
    Cancion.findAll({ where: { estado: true } })
        .then(data => { res.send(data) })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al recuperar las Canciones activas.',
            })
        })
}
