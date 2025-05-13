const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Group', {
    group_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    join_code: {
      type: DataTypes.CHAR(10),
      allowNull: true
    },
    max_users: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    min_rating: {
      type: DataTypes.DECIMAL(3,0),
      allowNull: true
    },
    filter_start_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    filter_end_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    filter_min_runtime: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    filter_max_runtime: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    owner_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    filter_isMovie: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'Group',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "group_id" },
        ]
      },
    ]
  });
};
