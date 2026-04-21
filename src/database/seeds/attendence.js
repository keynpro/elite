"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("attendances", [
      {
        id: "9b2d1b5c-8f3a-4d6f-9c2a-111111111111",
        date: "2025-04-01",
        status: "present",

        studentId: "6fa459ea-ee8a-3ca4-894e-db77e160355e",
        markedBy: "550e8400-e29b-41d4-a716-446655440002",

        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "9b2d1b5c-8f3a-4d6f-9c2a-222222222222",
        date: "2025-04-01",
        status: "absent",

        studentId: "6fa459ea-ee8a-3ca4-894e-db77e160355e",
        markedBy: "550e8400-e29b-41d4-a716-446655440002",

        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("attendances", null, {});
  },
};