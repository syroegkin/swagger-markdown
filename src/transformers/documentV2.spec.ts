import { expect } from 'chai';
import { transformSwaggerV2 } from './documentV2';

describe('transformSwaggerV2', () => {
  it('should create schemas', () => {
    const fixture = {
      swagger: '2.0',
      schemes: ['http', 'https'],
    };
    const expectedResult = '**Schemes:** http, https\n\n';
    const res = transformSwaggerV2(fixture as any, {} as any);
    expect(res).to.equal(expectedResult);
  });

  it('renders only operations belonging to each tag', () => {
    const ok = { responses: { 200: { description: 'OK' } } };
    const fixture = {
      swagger: '2.0',
      tags: [{ name: 'pets' }, { name: 'admin' }],
      paths: {
        '/pets': {
          get: { ...ok, tags: ['pets'], summary: 'List pets' },
          delete: { ...ok, tags: ['admin'], summary: 'Delete all pets' },
        },
      },
    };

    const res = transformSwaggerV2(fixture as any, {} as any);

    expect(res.match(/List pets/g)).to.have.length(1);
    expect(res.match(/Delete all pets/g)).to.have.length(1);
  });
});
