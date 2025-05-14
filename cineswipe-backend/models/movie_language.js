const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('movie_language', {
    imdb_id: {
      type: DataTypes.CHAR(16),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Movie',
        key: 'imdb_id'
      }
    },
    language_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Language',
        key: 'language_id'
      }
    },
    is_dub: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    is_sub: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'movie_language',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "imdb_id" },
          { name: "language_id" },
        ]
      },
      {
        name: "FK_movie_language_1",
        using: "BTREE",
        fields: [
          { name: "language_id" },
        ]
      },
    ]
  });
};
