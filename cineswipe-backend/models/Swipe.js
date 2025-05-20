const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Swipe', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'User',
        key: 'user_id'
      }
    },
    imdb_id: {
      type: DataTypes.CHAR(16),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Movie',
        key: 'imdb_id'
      }
    },
    match_session_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'MatchSession',
        key: 'match_session_id'
      }
    },
    result: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('current_timestamp')
    }
  }, {
    sequelize,
    tableName: 'Swipe',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "user_id" },
          { name: "imdb_id" },
          { name: "match_session_id" },
        ]
      },
      {
        name: "FK_Swipe_1",
        using: "BTREE",
        fields: [
          { name: "imdb_id" },
        ]
      },
      {
        name: "FK_Swipe_2",
        using: "BTREE",
        fields: [
          { name: "match_session_id" },
        ]
      },
    ]
  });
};
