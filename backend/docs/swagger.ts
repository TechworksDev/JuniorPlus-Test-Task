import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Notes API',
      version: '1.0.0',
      description: 'API платформы заметок',
    },
    servers: [{ url: '/api/v1' }],
    components: {
      schemas: {
        Note: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Моя заметка' },
            body: { type: 'string', nullable: true, example: 'Текст заметки' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
          },
        },
        NoteInput: {
          type: 'object',
          required: ['title'],
          properties: {
            title: { type: 'string', example: 'Моя заметка' },
            body: { type: 'string', example: 'Текст заметки' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'NOT_FOUND' },
                message: { type: 'string', example: 'Заметка не найдена' },
              },
            },
          },
        },
        ValidationError: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                code: { type: 'string', example: 'VALIDATION_ERROR' },
                message: { type: 'string', example: 'Некорректное тело запроса' },
                details: {
                  type: 'object',
                  additionalProperties: { type: 'array', items: { type: 'string' } },
                  example: { title: ['title обязателен'] },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ['./modules/**/*.ts'],
};

export const swaggerSpec = swaggerJSDoc(options);
