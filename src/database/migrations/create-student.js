"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("students", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },

      firstName: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      lastName: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      admissionNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      dateOfBirth: {
        type: Sequelize.DATEONLY,
      },

      gender: {
        type: Sequelize.ENUM("male", "female", "other"),
      },

      address: {
        type: Sequelize.TEXT,
      },

      phone: {
        type: Sequelize.STRING,
      },

      status: {
        type: Sequelize.ENUM("active", "inactive", "graduated"),
        defaultValue: "active",
      },

      userId: {
        type: Sequelize.UUID,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("students");
  },
};