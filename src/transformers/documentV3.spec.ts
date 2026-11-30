import { expect } from 'chai';
import { OpenAPIV3 } from 'openapi-types';
import { transformSwaggerV3 } from './documentV3';

describe('documentV3 transformer', () => {
  it('renders only operations belonging to each tag', () => {
    const ok = { responses: { 200: { description: 'OK' } } };
    const doc = {
      openapi: '3.0.0',
      info: { title: 'Test', version: '1.0' },
      tags: [{ name: 'pets' }, { name: 'admin' }],
      paths: {
        '/pets': {
          get: { ...ok, tags: ['pets'], summary: 'List pets' },
          delete: { ...ok, tags: ['admin'], summary: 'Delete all pets' },
        },
      },
    } as OpenAPIV3.Document;

    const result = transformSwaggerV3(doc, { input: '' });

    expect(result.match(/List pets/g)).to.have.length(1);
    expect(result.match(/Delete all pets/g)).to.have.length(1);
  });
});
