export function tagOperationDocument<T extends Record<string, unknown>>(versionFields: T) {
  const ok = { responses: { 200: { description: 'OK' } } };

  return {
    ...versionFields,
    tags: [{ name: 'pets' }, { name: 'admin' }],
    paths: {
      '/pets': {
        get: { ...ok, tags: ['pets'], summary: 'List pets' },
        delete: { ...ok, tags: ['admin'], summary: 'Delete all pets' },
      },
    },
  };
}
