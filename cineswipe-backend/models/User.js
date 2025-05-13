const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('User', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(320),
      allowNull: true
    },
    password_hash: {
      type: DataTypes.STRING(128),
      allowNull: true
    },
    is_admin: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    is_verified: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    is_guest: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'User',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
    ]
  });
};
