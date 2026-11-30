import { handler } from '../server/index.js';

export default async function apiHandler(req, res) {
  // Vercel serverless wrapper
  await handler(req, res);
}
