import { onRequest } from 'firebase-functions/v2/https';
  const server = import('firebase-frameworks');
  export const ssrbrightsproutslearnin = onRequest({"region":"us-east1"}, (req, res) => server.then(it => it.handle(req, res)));
  