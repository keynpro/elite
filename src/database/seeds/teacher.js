"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("teachers", [
      {
        id: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
        firstName: "Michael",
        lastName: "Brown",
        employeeId: "EMP001",
        subject: "Mathematics",
        phone: "07011111111",

        userId: "550e8400-e29b-41d4-a716-446655440002",

        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("teachers", null, {});
  },
};