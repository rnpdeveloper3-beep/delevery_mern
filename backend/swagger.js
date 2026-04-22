const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Sample API',
      version: '1.0.0',
      description: 'API documentation example',
    },
    servers: [
      {
        url: process.env.SERVER_URL || 'http://127.0.0.1:3000/',
      },
    ],
    tags: [
      {
        name: 'Auth',
        description: 'Authentication APIs',
      },
    ],
  },
  apis: [], // keep empty if using full spec below
};

const swaggerSpec = swaggerJsdoc(options);

// full manual spec
swaggerSpec.paths = {
  '/api/v1/auth/sms-send-otp': {
    post: {
      tags: ['Auth'],
      summary: 'Send OTP to phone number',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['phone'],
              properties: {
                phone: {
                  type: 'string',
                  example: '+916381839961',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: 'OTP sent successfully',
          content: {
            'application/json': {
              example: {
                success: true,
                message: 'OTP sent successfully',
                data: {},
              },
            },
          },
        },
        400: {
          description: 'Bad request',
        },
        500: {
          description: 'Internal server error',
        },
      },
    },
  },

  '/api/v1/auth/sms-verify-otp': {
    post: {
      tags: ['Auth'],
      summary: 'Verify phone OTP',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['phone', 'otp'],
              properties: {
                phone: {
                  type: 'string',
                  example: '+916381839961',
                },
                otp: {
                  type: 'string',
                  example: '283868',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: 'OTP verified successfully',
          content: {
            'application/json': {
              example: {
                success: true,
                message: 'OTP verified successfully',
                data: {},
              },
            },
          },
        },
        400: {
          description: 'Invalid OTP or bad request',
        },
        500: {
          description: 'Internal server error',
        },
      },
    },
  },

  '/api/v1/auth/send-otp': {
    post: {
      tags: ['Auth'],
      summary: 'Send OTP to email',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['email'],
              properties: {
                email: {
                  type: 'string',
                  format: 'email',
                  example: 'shrinivasan564@gmail.com',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: 'OTP sent successfully',
          content: {
            'application/json': {
              example: {
                success: true,
                message: 'OTP sent successfully',
                data: {},
              },
            },
          },
        },
        400: {
          description: 'Bad request',
        },
        500: {
          description: 'Internal server error',
        },
      },
    },
  },

  '/api/v1/auth/verify-otp': {
    post: {
      tags: ['Auth'],
      summary: 'Verify email OTP',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['email', 'otp'],
              properties: {
                email: {
                  type: 'string',
                  format: 'email',
                  example: 'shrinivasan564@gmail.com',
                },
                otp: {
                  type: 'string',
                  example: '543209',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: 'OTP verified successfully',
          content: {
            'application/json': {
              example: {
                success: true,
                message: 'OTP verified successfully',
                data: {},
              },
            },
          },
        },
        400: {
          description: 'Invalid OTP or bad request',
        },
        500: {
          description: 'Internal server error',
        },
      },
    },
  },
};

module.exports = swaggerSpec;