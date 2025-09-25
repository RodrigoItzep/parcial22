module.exports = app => {
const canciones = require('../controllers/cancion.controller')
const router = require('express').Router()


router.post('/create/', canciones.create)
router.get('/', canciones.findAll)
router.get('/:id', canciones.findOne)
router.put('/update/:id', canciones.update)
router.delete('/delete/:id', canciones.delete)
router.delete('/delete/', canciones.deleteAll) // opcional


app.use('/api/canciones', router)
}