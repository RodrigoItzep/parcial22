module.exports = (sequelize, Sequelize) => {
const Cancion = sequelize.define('cancion', {
nombre: { type: Sequelize.STRING, allowNull: false },
descripcion: { type: Sequelize.STRING },
artista: { type: Sequelize.STRING, allowNull: false },
duracionSeg: { type: Sequelize.INTEGER }, // duración en segundos
extension: { // mp3, wav, flac
type: Sequelize.ENUM('mp3', 'wav', 'flac'),
allowNull: false
},
album: { type: Sequelize.STRING },
anioLanzamiento: { type: Sequelize.INTEGER }
}, {
tableName: 'canciones'
})
return Cancion
}