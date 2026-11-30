import { expect } from 'chai';
import { OpenAPIV3 } from 'openapi-types';
import { transformSwaggerV3 } from './documentV3';
import { tagOperationDocument } from './_tag-operations-test-utils';

describe('documentV3 transformer', () => {
  it('renders only operations belonging to each tag', () => {
    const doc = tagOperationDocument({
      openapi: '3.0.0',
      info: { title: 'Test', version: '1.0' },
    }) as OpenAPIV3.Document;

    const result = transformSwaggerV3(doc, { input: '' });

    expect(result.match(/List pets/g)).to.have.length(1);
    expect(result.match(/Delete all pets/g)).to.have.length(1);
  });
});
