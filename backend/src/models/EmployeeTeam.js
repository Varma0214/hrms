// src/models/EmployeeTeam.js (Join table for M:N)
module.exports = (sequelize, DataTypes) => {
  const EmployeeTeam = sequelize.define('EmployeeTeam', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employee_id: { type: DataTypes.INTEGER, references: { model: 'employees', key: 'id' } },
    team_id: { type: DataTypes.INTEGER, references: { model: 'teams', key: 'id' } },
  }, {
    tableName: 'employee_teams',
    timestamps: true,
    createdAt: 'assigned_at',
    updatedAt: false,
  });

  EmployeeTeam.associate = function(models) {
    // Relationships are defined in Employee and Team models
  };
  return EmployeeTeam;
};