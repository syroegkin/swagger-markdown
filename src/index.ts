import $RefParser, { type $Refs } from '@apidevtools/json-schema-ref-parser';
import fs from 'node:fs';
import { OpenAPIV2, OpenAPIV3, OpenAPIV3_1 } from 'openapi-types';
import { AllSwaggerDocumentVersions, Options } from './types';
import { assertValidDocument } from './lib/assertValidDocument';
import { isV2Document, isV30Document, isV3Document } from './lib/detectDocumentVersion';
import { transformSwaggerV2 } from './transformers/documentV2';
import { transformSwaggerV3 } from './transformers/documentV3';
import { transformSwaggerV3_1 } from './transformers/documentV3_1';

function dereferenceNode(
  node: AllSwaggerDocumentVersions,
  $refs: $Refs | undefined,
  resolvingRefs: Set<string>,
): AllSwaggerDocumentVersions {
  if (node === null || typeof node !== 'object') return node;
  const obj = {} as AllSwaggerDocumentVersions;
  const entries = Object.entries(node);
  for (let i = 0; i < entries.length; i++) {
    const [key, value] = entries[i];
    if (Array.isArray(value)) {
      obj[key] = value.map((item) => dereferenceNode(item, $refs, resolvingRefs));
    } else if (
      key === '$ref'
      && !value.startsWith('#/definitions/') // V2
      && !value.startsWith('#/components/schemas') // V3
    ) {
      if (resolvingRefs.has(value)) {
        obj[key] = value;
      } else {
        resolvingRefs.add(value);
        try {
          return dereferenceNode(
            $refs.get(value) as unknown as AllSwaggerDocumentVersions,
            $refs,
            resolvingRefs,
          );
        } finally {
          resolvingRefs.delete(value);
        }
      }
    } else {
      obj[key] = dereferenceNode(value, $refs, resolvingRefs);
    }
  }
  return obj;
}

/**
 * Replace all $refs with their values,
 * except model definitions as these have their own section in the result md document
 *
 * @export
 * @param {AllSwaggerDocumentVersions} node
 * @param {$Refs} [$refs]
 * @return {*}  {AllSwaggerDocumentVersions}
 */
export function partiallyDereference(
  node: AllSwaggerDocumentVersions,
  $refs?: $Refs,
): AllSwaggerDocumentVersions {
  return dereferenceNode(node, $refs, new Set());
}

/**
 * Tidy up markdown
 *
 * @export
 * @param {string} markdown
 * @return {*}  {string}
 */
export function tidyMarkdown(markdown: string): string {
  // Remove newlines at the end of the file
  markdown = markdown.replace(/\n+$/, '');
  // Add newline at the end of the file if it does not have one
  if (!markdown.endsWith('\n')) {
    markdown += '\n';
  }
  // Remove duplicate newlines
  markdown = markdown.replace(/\n{2,}/g, '\n\n');
  return markdown;
}

/**
 * Check version of the document,
 * run appropriate processor and beautify the markdown after processing.
 *
 * @export
 * @param {AllSwaggerDocumentVersions} inputDoc
 * @param {Options} options
 * @return {*}  {string}
 */
export function transfromSwagger(inputDoc: AllSwaggerDocumentVersions, options: Options): string {
  let plainDocument = '';

  if (isV2Document(inputDoc) || options.forceVersion === '2') {
    // Quick hack to allow version 3 to be processed as it version 2
    // Will be removed as soon as support of version 3 will be in place`
    plainDocument = transformSwaggerV2(inputDoc as OpenAPIV2.Document, options);
  } else if (isV30Document(inputDoc)) {
    plainDocument = transformSwaggerV3(inputDoc as OpenAPIV3.Document, options);
  } else if (isV3Document(inputDoc)) {
    // 3.1, and a newer 3.x is rendered as the newest version we know
    plainDocument = transformSwaggerV3_1(inputDoc as OpenAPIV3_1.Document, options);
  } else if (options.forceVersion === '3') {
    plainDocument = transformSwaggerV3(inputDoc as OpenAPIV3.Document, options);
  } else {
    throw new Error('Can not detect version or this version is not supported');
  }

  // There can be nothing to render, e.g. a document with no info and no paths
  return tidyMarkdown(plainDocument || '');
}

/**
 * Read the document and bundle all the external $refs into it
 *
 * @param {string} input path to the document
 */
async function readDocument(
  input: string,
): Promise<{ document: AllSwaggerDocumentVersions, $refs: $Refs }> {
  const parser = new $RefParser();
  // Check the document before reading the files and URLs it refers to
  const document = await parser.parse(input);
  assertValidDocument(document, input);
  const bundle = await parser.bundle(input, document, {});
  const $refs = await parser.resolve(bundle);
  return { document: parser.schema as AllSwaggerDocumentVersions, $refs };
}

/**
 * @export
 * @param {Options} options
 * @return {*}  {Promise<string>}
 */
export async function transformFile(options: Options): Promise<string> {
  const { document, $refs } = await readDocument(options.input);
  const dereferencedDocument = partiallyDereference(document, $refs);
  const markdown = transfromSwagger(dereferencedDocument, options);

  if (options.output) {
    fs.writeFileSync(options.output, markdown);
  }

  return markdown;
}
