import { expect } from 'chai';
import { transformSwaggerV2 } from './documentV2';
import { tagOperationDocument } from './_tag-operations-test-utils';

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
    const fixture = tagOperationDocument({ swagger: '2.0' });

    const res = transformSwaggerV2(fixture as any, {} as any);

    expect(res.match(/List pets/g)).to.have.length(1);
    expect(res.match(/Delete all pets/g)).to.have.length(1);
  });
});
