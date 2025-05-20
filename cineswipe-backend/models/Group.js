const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Group', {
    group_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    join_code: {
      type: DataTypes.CHAR(10),
      allowNull: false,
      unique: "join_code"
    },
    max_users: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 10
    },
    min_rating: {
      type: DataTypes.DECIMAL(3,1),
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
      allowNull: false,
      references: {
        model: 'User',
        key: 'user_id'
      }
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
      {
        name: "join_code",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "join_code" },
        ]
      },
      {
        name: "FK_group_owner",
        using: "BTREE",
        fields: [
          { name: "owner_id" },
        ]
      },
    ]
  });
};
