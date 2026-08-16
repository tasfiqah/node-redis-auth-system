const swaggerUi = require('swagger-ui-express');

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'User Session & Redis Notes API',
    version: '1.0.0',
    description: 'API documentation using Swagger UI for Node.js, Express, JWT, and Redis.'
  },
  servers: [
    {
      url: `http://localhost:${process.env.PORT || 5000}`
    }
  ],
  paths: {
    '/': {
      get: {
        summary: 'Welcome API',
        responses: { 200: { description: 'Successful response' } }
      }
    },
    '/api/login': {
      post: {
        summary: 'User Login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  username: { type: 'string', example: 'student' },
                  password: { type: 'string', example: '123456' }
                }
              }
            }
          }
        },
        responses: { 200: { description: 'Login successful' } }
      }
    },
    '/api/dashboard': {
      get: {
        summary: 'Protected Dashboard Route',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Dashboard accessed successfully' } }
      }
    },
    '/api/note': {
      post: {
        summary: 'Save a Note in Redis (Expires in 10 mins)',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  note: { type: 'string', example: 'Learn Express.js middleware.' }
                }
              }
            }
          }
        },
        responses: { 200: { description: 'Note saved successfully' } }
      },
      get: {
        summary: 'View Saved Note from Redis',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Returns the note' } }
      },
      delete: {
        summary: 'Delete Note from Redis',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Note deleted successfully' } }
      }
    },
    '/api/logout': {
      post: {
        summary: 'Logout User',
        responses: { 200: { description: 'Cookie cleared successfully' } }
      }
    }
  },
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  }
};

const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};

module.exports = setupSwagger;