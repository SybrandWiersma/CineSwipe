const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Movie', {
    imdb_id: {
      type: DataTypes.CHAR(16),
      allowNull: false,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    average_rating: {
      type: DataTypes.DECIMAL(3,1),
      allowNull: true
    },
    runtime_min: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    age_rating: {
      type: DataTypes.STRING(10),
      allowNull: true
    },
    release_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    trailer_url: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    poster_url: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    description: {
      type: DataTypes.STRING(1048),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'Movie',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "imdb_id" },
        ]
      },
    ]
  });
};
