const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')


const app = express()


// Ajusta el origen según dónde corra tu front
const corsOptions = { origin: 'http://localhost:8081' }
app.use(cors(corsOptions))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))


const db = require('./app/models')
// Sincroniza modelos con la BD
// db.sequelize.sync({ force: false })
db.sequelize.authenticate()
.then(() => console.log('Conexión a BD exitosa'))
.catch(err => console.error(' Error de BD:', err))


app.get('/', (req, res) => {
res.json({ message: 'API Catálogo de Canciones.' })
})


// Rutas
require('./app/routes/cancion.route.js')(app)


const PORT = process.env.PORT || 8081
app.listen(PORT, () => {
console.log(`Servidor corriendo en el puerto ${PORT}.`)
})