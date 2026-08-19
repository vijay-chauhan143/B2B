const swaggerJSDoc = require('swagger-jsdoc');

const port = process.env.PORT || 5000;

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Mini Listing Interest Flow API',
    version: '1.0.0',
    description: 'REST API for a marketplace listing and interest management application.',
  },
  servers: [
    {
      url: `http://localhost:${port}`,
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '65f123456789abcdef123456' },
          name: { type: 'string', example: 'Vijay' },
          email: { type: 'string', example: 'vijay@example.com' },
          role: { type: 'string', example: 'user' },
        },
      },
      RegisterRequest: {
        type: 'object',
        required: ['name', 'email', 'password'],
        properties: {
          name: { type: 'string', example: 'Vijay' },
          email: { type: 'string', format: 'email', example: 'vijay@example.com' },
          password: { type: 'string', example: 'Password123' },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'vijay@example.com' },
          password: { type: 'string', example: 'Password123' },
        },
      },
      Item: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '65f123456789abcdef123456' },
          title: { type: 'string', example: 'Premium Apartment' },
          category: { type: 'string', example: 'Residential' },
          areaCode: { type: 'string', example: '160055' },
          price: { type: 'number', example: 4500000 },
          status: { type: 'string', enum: ['Available', 'Pending', 'Sold', 'Inactive'], example: 'Available' },
          description: { type: 'string', example: 'Premium residential property' },
          seller: { $ref: '#/components/schemas/User' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      CreateItemRequest: {
        type: 'object',
        required: ['title', 'category', 'areaCode', 'price'],
        properties: {
          title: { type: 'string', example: 'Premium Apartment' },
          category: { type: 'string', example: 'Residential' },
          areaCode: { type: 'string', example: '160055' },
          price: { type: 'number', example: 4500000 },
          status: { type: 'string', enum: ['Available', 'Pending', 'Sold', 'Inactive'], example: 'Available' },
          description: { type: 'string', example: 'Premium residential property' },
        },
      },
      Interest: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '65f123456789abcdef123456' },
          itemId: { type: 'string', example: '65f123456789abcdef123456' },
          userId: { type: 'string', example: '65f123456789abcdef123456' },
          status: { type: 'string', enum: ['Pending', 'Approved', 'Rejected'], example: 'Pending' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      CreateInterestRequest: {
        type: 'object',
        required: ['itemId'],
        properties: {
          itemId: { type: 'string', example: '65f123456789abcdef123456' },
        },
      },
      UpdateInterestStatusRequest: {
        type: 'object',
        required: ['status'],
        properties: {
          status: { type: 'string', enum: ['Pending', 'Approved', 'Rejected'], example: 'Approved' },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          page: { type: 'number', example: 1 },
          limit: { type: 'number', example: 20 },
          total: { type: 'number', example: 100 },
          totalPages: { type: 'number', example: 5 },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Validation failed' },
          errors: {
            type: 'array',
            items: { type: 'object', properties: { field: { type: 'string' }, message: { type: 'string' } } },
          },
        },
      },
    },
  },
  security: [],
  tags: [
    { name: 'Health', description: 'Health check' },
    { name: 'Authentication', description: 'Register and login' },
    { name: 'Items', description: 'Listings and filters' },
    { name: 'Interests', description: 'Interest submission and admin actions' },
  ],
  paths: {
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'API health check',
        responses: {
          '200': { description: 'OK', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, message: { type: 'string' } } }, example: { success: true, message: 'API is running' } } } },
        },
      },
    },
    '/api/auth/register': {
      post: {
        tags: ['Authentication'],
        summary: 'Register a new user',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } } },
        responses: {
          '201': { description: 'User registered', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, message: { type: 'string' }, user: { $ref: '#/components/schemas/User' } } }, example: { success: true, message: 'User registered successfully', user: { _id: '65f123...', name: 'Vijay', email: 'vijay@example.com', role: 'user' } } } } },
          '400': { description: 'Validation failed', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '409': { description: 'Conflict - email exists', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Authentication'],
        summary: 'Login and receive JWT',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } } },
        responses: {
          '200': { description: 'Logged in', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, token: { type: 'string' }, user: { $ref: '#/components/schemas/User' } } }, example: { success: true, token: 'eyJhbGci...', user: { _id: '65f123...', name: 'Vijay', email: 'vijay@example.com', role: 'user' } } } } },
          '400': { description: 'Validation failed', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '401': { description: 'Invalid credentials', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/api/items': {
      get: {
        tags: ['Items'],
        summary: 'Get listings with filtering and pagination',
        parameters: [
          { name: 'category', in: 'query', schema: { type: 'string' }, description: 'Filter by category', example: 'Residential' },
          { name: 'areaCode', in: 'query', schema: { type: 'string' }, description: 'Filter by area code', example: '160055' },
          { name: 'minPrice', in: 'query', schema: { type: 'number' }, description: 'Minimum price', example: 1000000 },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' }, description: 'Maximum price', example: 5000000 },
          { name: 'status', in: 'query', schema: { type: 'string' }, description: 'Filter by status', example: 'Available' },
          { name: 'page', in: 'query', schema: { type: 'number' }, description: 'Page number (default 1)', example: 1 },
          { name: 'limit', in: 'query', schema: { type: 'number' }, description: 'Page size (default 20, max 50)', example: 20 },
        ],
        responses: {
          '200': { description: 'List of items', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { type: 'array', items: { $ref: '#/components/schemas/Item' } }, pagination: { $ref: '#/components/schemas/Pagination' } } }, example: { success: true, data: [ { _id: '65f123456789abcdef123456', title: 'Premium Apartment', category: 'Residential', areaCode: '160055', price: 4500000, status: 'Available' } ], pagination: { page: 1, limit: 20, total: 100, totalPages: 5 } } } } },
          '400': { description: 'Bad request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
      post: {
        tags: ['Items'],
        summary: 'Create a listing (admin only)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/CreateItemRequest' } } } },
        responses: {
          '201': { description: 'Created', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { $ref: '#/components/schemas/Item' } } }, example: { success: true, data: { _id: '65f123...', title: 'Premium Apartment', category: 'Residential', areaCode: '160055', price: 4500000, status: 'Available' } } } } },
          '400': { description: 'Validation failed', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '403': { description: 'Forbidden - admin required', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/api/items/{id}': {
      get: {
        tags: ['Items'],
        summary: 'Get item by id',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'MongoDB ObjectId', example: '65f123456789abcdef123456' }],
        responses: {
          '200': { description: 'Item detail', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { $ref: '#/components/schemas/Item' } } }, example: { success: true, data: { _id: '65f123...', title: 'Premium Apartment', category: 'Residential', areaCode: '160055', price: 4500000, status: 'Available', description: 'Premium property' } } } } },
          '400': { description: 'Invalid id', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '404': { description: 'Not found', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/api/interests': {
      post: {
        tags: ['Interests'],
        summary: 'Submit interest for an item (authenticated)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/CreateInterestRequest' } } } },
        responses: {
          '201': { description: 'Interest submitted', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, message: { type: 'string' }, data: { $ref: '#/components/schemas/Interest' } } }, example: { success: true, message: 'Interest submitted successfully', data: { _id: '65f123...', itemId: '65f123...', userId: '65f123...', status: 'Pending' } } } } },
          '400': { description: 'Bad request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '409': { description: 'Conflict - duplicate interest', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
      get: {
        tags: ['Interests'],
        summary: 'Admin: list interests with pagination',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'status', in: 'query', schema: { type: 'string' }, description: 'Filter by status', example: 'Pending' },
          { name: 'itemId', in: 'query', schema: { type: 'string' }, description: 'Filter by itemId', example: '65f123...' },
          { name: 'page', in: 'query', schema: { type: 'number' }, example: 1 },
          { name: 'limit', in: 'query', schema: { type: 'number' }, example: 20 },
        ],
        responses: {
          '200': { description: 'List of interests', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { type: 'array', items: { $ref: '#/components/schemas/Interest' } }, pagination: { $ref: '#/components/schemas/Pagination' } } }, example: { success: true, data: [ { _id: '65f123...', itemId: '65f123...', userId: '65f123...', status: 'Pending' } ], pagination: { page: 1, limit: 20, total: 10, totalPages: 1 } } } } },
          '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '403': { description: 'Forbidden - admin required', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/api/interests/my': {
      get: {
        tags: ['Interests'],
        summary: 'Get interests for authenticated user',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': { description: 'User interests', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { type: 'array', items: { $ref: '#/components/schemas/Interest' } } } }, example: { success: true, data: [ { _id: '65f123...', itemId: '65f123...', userId: '65f123...', status: 'Pending' } ] } } } },
          '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/api/interests/{id}/status': {
      patch: {
        tags: ['Interests'],
        summary: 'Admin: update interest status',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'MongoDB ObjectId', example: '65f123456789abcdef123456' }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdateInterestStatusRequest' } } } },
        responses: {
          '200': { description: 'Status updated', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, message: { type: 'string' }, data: { $ref: '#/components/schemas/Interest' } } }, example: { success: true, message: 'Interest status updated', data: { _id: '65f123...', status: 'Approved' } } } } },
          '400': { description: 'Bad request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '403': { description: 'Forbidden - admin required', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '404': { description: 'Not found', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
  },
};

const options = {
  definition: swaggerDefinition,
  apis: [],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
