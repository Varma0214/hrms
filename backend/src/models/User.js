// src/models/User.js
const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    organisation_id: { type: DataTypes.INTEGER, references: { model: 'organisations', key: 'id' } },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    name: { type: DataTypes.STRING },
  }, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  });

  User.associate = function(models) {
    User.belongsTo(models.Organisation, { foreignKey: 'organisation_id' });
  };

  // Instance method for password validation
  User.prototype.validPassword = function(password) {
    return bcrypt.compareSync(password, this.password_hash);
  };

  return User;
};