import { QueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';

/**
 * Submit one form without retrying or queuing email when offline.
 *
 * @param kind - Endpoint for the form.
 * @returns The submission state and controls.
 */
const useSubmission = (kind: 'contact' | 'order') => {
  const [client] = useState(() => new QueryClient());

  const mutation = useMutation(
    {
      mutationKey: ['mail', kind],
      retry: false,
      networkMode: 'always',
      gcTime: 0,
      mutationFn: async (fields: FormData) => {
        const response = await fetch(`/api/${kind}/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fields))
        });

        if (response.status === 201) return 'success' as const;

        if (response.status === 204) return 'preview' as const;

        throw new Error(response.status === 400 ? 'invalid' : 'error');
      }
    },
    client
  );

  const status = mutation.isSuccess
    ? mutation.data
    : mutation.error?.message === 'invalid'
      ? 'invalid'
      : mutation.status;

  return { send: mutation.mutate, status, reset: mutation.reset };
};

export default useSubmission;
