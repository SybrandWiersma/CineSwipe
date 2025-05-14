const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('movie_platform', {
    imdb_id: {
      type: DataTypes.CHAR(16),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Movie',
        key: 'imdb_id'
      }
    },
    platform_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Platform',
        key: 'platform_id'
      }
    }
  }, {
    sequelize,
    tableName: 'movie_platform',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "imdb_id" },
          { name: "platform_id" },
        ]
      },
      {
        name: "FK_movie_platform_1",
        using: "BTREE",
        fields: [
          { name: "platform_id" },
        ]
      },
    ]
  });
};
