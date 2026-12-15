import { initBotId } from 'botid/client/core';

/* Paths must match the fetch URLs in useSubmission, with the trailing slash. */
initBotId({
  protect: [
    { path: '/api/contact/', method: 'POST' },
    { path: '/api/order/', method: 'POST' }
  ]
});
