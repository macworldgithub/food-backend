import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'Regola API',
      version: '1.0.0',
      description: 'API documentation for the Regola food & beverage compliance platform',
    },

    servers: [
      {
        url: 'http://localhost:5000/api/',
        description: 'Local development server',
      },
    ],

    tags: [
      {
        name: 'Authentication',
        description: 'User authentication and workspace access management',
      },
      {
        name: 'Reviews',
        description: 'Product claim review creation and management',
      },
      {
        name: 'Documents',
        description: 'Review document upload and OCR processing',
      },
      {
        name: 'Analysis',
        description: 'Regulatory compliance analysis engine',
      },
      {
        name: 'Approvals',
        description: 'Review approval workflow and comments',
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
    },
  },

  apis: ['./src/routes/**/*.ts', './src/controllers/**/*.ts'],
};

export const swaggerSpec = swaggerJSDoc(options);
