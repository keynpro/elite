"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("students", [
      {
        id: "6fa459ea-ee8a-3ca4-894e-db77e160355e",
        firstName: "John",
        lastName: "Doe",
        admissionNumber: "ADM001",
        dateOfBirth: "2008-05-10",
        gender: "male",
        address: "Kigali, Rwanda",
        phone: "08011111111",
        status: "active",

        userId: "550e8400-e29b-41d4-a716-446655440003",

        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("students", null, {});
  },
};