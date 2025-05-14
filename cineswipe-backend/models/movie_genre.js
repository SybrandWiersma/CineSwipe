const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('movie_genre', {
    imdb_id: {
      type: DataTypes.CHAR(16),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Movie',
        key: 'imdb_id'
      }
    },
    genre_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Genre',
        key: 'genre_id'
      }
    }
  }, {
    sequelize,
    tableName: 'movie_genre',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "imdb_id" },
          { name: "genre_id" },
        ]
      },
      {
        name: "FK_movie_genre_1",
        using: "BTREE",
        fields: [
          { name: "genre_id" },
        ]
      },
    ]
  });
};
