const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('movie_interest', {
    imdb_id: {
      type: DataTypes.CHAR(16),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Movie',
        key: 'imdb_id'
      }
    },
    interest_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Interest',
        key: 'interest_id'
      }
    }
  }, {
    sequelize,
    tableName: 'movie_interest',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "imdb_id" },
          { name: "interest_id" },
        ]
      },
      {
        name: "FK_movie_interest_1",
        using: "BTREE",
        fields: [
          { name: "interest_id" },
        ]
      },
    ]
  });
};
