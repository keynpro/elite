const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Inter API",
    version: "1.0.0",
    description: "Swagger documentation for the Inter API.",
  },
  servers: [
    {
      url: "http://localhost:5000",
      description: "Local development server",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "John Doe" },
          email: { type: "string", format: "email", example: "john@example.com" },
          role: { type: "string", example: "user" },
        },
      },
      AuthRequest: {
        type: "object",
        properties: {
          email: { type: "string", format: "email", example: "john@example.com" },
          password: { type: "string", example: "secret123" },
        },
        required: ["email", "password"],
      },
      Notification: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          title: { type: "string", example: "New appointment" },
          message: { type: "string", example: "Your appointment is confirmed." },
          read: { type: "boolean", example: false },
        },
      },
      Appointment: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          doctorId: { type: "integer", example: 10 },
          userId: { type: "integer", example: 5 },
          date: { type: "string", format: "date-time", example: "2026-05-01T09:30:00.000Z" },
          status: { type: "string", example: "scheduled" },
        },
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
  paths: {
    "/api/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthRequest" },
            },
          },
        },
        responses: {
          "200": { description: "Registration successful" },
          "400": { description: "Validation or existing user error" },
        },
      },
    },
    "/api/login": {
      post: {
        tags: ["Auth"],
        summary: "Login and receive a JWT token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthRequest" },
            },
          },
        },
        responses: {
          "200": {
            description: "Login successful",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    token: { type: "string", example: "eyJhbGciOiJI..." },
                  },
                },
              },
            },
          },
          "401": { description: "Invalid credentials" },
        },
      },
    },
    "/api/getAllUsers": {
      get: {
        tags: ["Users"],
        summary: "Get all users",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "List of users",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
      },
    },
    "/api/getUserById/{id}": {
      get: {
        tags: ["Users"],
        summary: "Get a user by ID",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "User found",
            content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } },
          },
          "404": { description: "User not found" },
        },
      },
    },
    "/api/createUser": {
      post: {
        tags: ["Users"],
        summary: "Create a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", example: "Jane Doe" },
                  email: { type: "string", format: "email", example: "jane@example.com" },
                  password: { type: "string", example: "secret123" },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "User created" },
          "400": { description: "Invalid request" },
        },
      },
    },
    "/api/updateUser/{id}": {
      put: {
        tags: ["Users"],
        summary: "Update user information",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/User" },
            },
          },
        },
        responses: {
          "200": { description: "User updated" },
          "404": { description: "User not found" },
        },
      },
    },
    "/api/deleteUser/{id}": {
      delete: {
        tags: ["Users"],
        summary: "Delete a user",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": { description: "User deleted" },
          "404": { description: "User not found" },
        },
      },
    },
    "/api/notifications": {
      get: {
        tags: ["Notifications"],
        summary: "Get all notifications for current user",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "Notifications list",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Notification" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Notifications"],
        summary: "Create a new notification",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Notification" },
            },
          },
        },
        responses: { "201": { description: "Notification created" } },
      },
    },
    "/api/notifications/stats": {
      get: {
        tags: ["Notifications"],
        summary: "Get notification statistics",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Statistics returned" },
        },
      },
    },
    "/api/notifications/{id}": {
      get: {
        tags: ["Notifications"],
        summary: "Get notification by ID",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses: {
          "200": { description: "Notification details" },
          "404": { description: "Notification not found" },
        },
      },
      put: {
        tags: ["Notifications"],
        summary: "Update notification",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "integer" } },
        ],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/Notification" } } },
        },
        responses: { "200": { description: "Notification updated" } },
      },
      delete: {
        tags: ["Notifications"],
        summary: "Delete a notification",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "integer" } },
        ],
        responses: { "200": { description: "Notification deleted" } },
      },
    },
    "/api/notifications/{id}/read": {
      put: {
        tags: ["Notifications"],
        summary: "Mark notification as read",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Notification marked as read" } },
      },
    },
    "/api/notifications/{id}/approve": {
      put: {
        tags: ["Notifications"],
        summary: "Approve appointment",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Appointment approved" } },
      },
    },
    "/api/notifications/{id}/cancel": {
      put: {
        tags: ["Notifications"],
        summary: "Cancel appointment",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Appointment canceled" } },
      },
    },
    "/api/appointments": {
      get: {
        tags: ["Appointments"],
        summary: "Get appointments for current user",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "User appointments",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Appointment" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Appointments"],
        summary: "Create a new appointment",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Appointment" },
            },
          },
        },
        responses: { "201": { description: "Appointment created" } },
      },
    },
    "/api/appointments/availability": {
      get: {
        tags: ["Appointments"],
        summary: "Get doctor availability",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Availability returned" } },
      },
    },
    "/api/appointments/{id}": {
      get: {
        tags: ["Appointments"],
        summary: "Get appointment by ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Appointment details" }, "404": { description: "Not found" } },
      },
      put: {
        tags: ["Appointments"],
        summary: "Update appointment",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Appointment" } } } },
        responses: { "200": { description: "Appointment updated" } },
      },
      delete: {
        tags: ["Appointments"],
        summary: "Delete appointment",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Appointment deleted" } },
      },
    },
    "/api/appointments/{id}/cancel": {
      put: {
        tags: ["Appointments"],
        summary: "Cancel an appointment",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Appointment canceled" } },
      },
    },
    "/api/appointments/{id}/complete": {
      put: {
        tags: ["Appointments"],
        summary: "Mark appointment as completed",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Appointment completed" } },
      },
    },
  },
};

export default swaggerDocument;
