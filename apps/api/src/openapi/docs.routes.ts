import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { buildOpenApiDocument } from './document';

const document = buildOpenApiDocument();

export const docsRouter = Router();

docsRouter.get('/docs.json', (_req, res) => {
  res.json(document);
});

docsRouter.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(document, {
    customSiteTitle: document.info.title,
    // The default validator badge loads an image from an external host
    swaggerOptions: { validatorUrl: null },
  }),
);
