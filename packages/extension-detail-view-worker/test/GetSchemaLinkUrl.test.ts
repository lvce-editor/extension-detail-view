import { expect, test } from '@jest/globals'
import * as GetSchemaLinkUrl from '../src/parts/GetSchemaLinkUrl/GetSchemaLinkUrl.ts'

const EXTENSION_URI: string = 'https://example.com/extensions/sample/'

test.each([
  { expected: '', extensionUri: EXTENSION_URI, name: 'empty string schema returns empty string', schema: '' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'null schema returns empty string', schema: null },
  { expected: '', extensionUri: EXTENSION_URI, name: 'undefined schema returns empty string', schema: undefined },
  { expected: '', extensionUri: EXTENSION_URI, name: 'non-string schema returns empty string', schema: 123 },
  { expected: '', extensionUri: EXTENSION_URI, name: 'schema with leading whitespace returns empty string', schema: ' https://example.com' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'schema with trailing whitespace returns empty string', schema: 'https://example.com ' },
  {
    expected: '',
    extensionUri: EXTENSION_URI,
    name: 'schema with both leading and trailing whitespace returns empty string',
    schema: ' https://example.com ',
  },
  {
    expected: 'https://json.schemastore.org/package.json',
    extensionUri: EXTENSION_URI,
    name: 'valid external https url is returned as is',
    schema: 'https://json.schemastore.org/package.json',
  },
  {
    expected: 'http://example.com/schema.json',
    extensionUri: EXTENSION_URI,
    name: 'valid external http url is returned as is',
    schema: 'http://example.com/schema.json',
  },
  { expected: '', extensionUri: EXTENSION_URI, name: 'invalid external url with no hostname returns empty string', schema: 'https://' },
  {
    expected: '',
    extensionUri: EXTENSION_URI,
    name: 'invalid external url with ftp protocol returns empty string',
    schema: 'ftp://example.com/schema.json',
  },
  {
    expected: 'https://example.com/extensions/sample/schemas/package.json',
    extensionUri: EXTENSION_URI,
    name: 'valid relative path resolves against extension uri',
    schema: 'schemas/package.json',
  },
  {
    expected: 'file:///usr/lib/lvce/resources/app/static/hash/extensions/builtin.language-features-typescript/schemas/tsconfig.schema.json',
    extensionUri: 'file:///usr/lib/lvce/resources/app/static/hash/extensions/builtin.language-features-typescript',
    name: 'valid relative path resolves against extension uri without trailing slash',
    schema: './schemas/tsconfig.schema.json',
  },
  {
    expected: 'https://example.com/extensions/sample/schemas/config.json',
    extensionUri: EXTENSION_URI,
    name: 'relative path with ./ prefix resolves correctly',
    schema: './schemas/config.json',
  },
  {
    expected: 'https://example.com/extensions/shared/schema.json',
    extensionUri: EXTENSION_URI,
    name: 'relative path with ../ prefix resolves correctly',
    schema: '../shared/schema.json',
  },
  {
    expected: 'https://example.com/schemas/package.json',
    extensionUri: EXTENSION_URI,
    name: 'absolute relative path with / prefix resolves correctly',
    schema: '/schemas/package.json',
  },
  {
    expected: 'https://example.com/extensions/sample/schema.tsconfig.json',
    extensionUri: EXTENSION_URI,
    name: 'relative path with file extension resolves correctly',
    schema: 'schema.tsconfig.json',
  },
  {
    expected: 'https://example.com/extensions/sample/config.v2.json',
    extensionUri: EXTENSION_URI,
    name: 'relative path with dots in filename is valid',
    schema: 'config.v2.json',
  },
  { expected: '', extensionUri: EXTENSION_URI, name: 'invalid schema with spaces and dots is not treated as link', schema: '... ' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'relative path with whitespace returns empty string', schema: 'schemas/package .json' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'relative path with scheme separator returns empty string', schema: 'schemas://package.json' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'only dots returns empty string', schema: '...' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'single dot returns empty string', schema: '.' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'empty string after trimming returns empty string', schema: ' '.repeat(3) },
  { expected: '', extensionUri: EXTENSION_URI, name: 'relative path with invalid characters returns empty string', schema: 'schemas/file@name.json' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'relative path with no alphanumeric characters returns empty string', schema: './-_-' },
  { expected: '', extensionUri: EXTENSION_URI, name: 'relative path with only dots and slashes returns empty string', schema: './../.' },
  {
    expected: 'https://example.com/extensions/sample/schemas/my-schema.json',
    extensionUri: EXTENSION_URI,
    name: 'valid relative path with hyphens resolves correctly',
    schema: 'schemas/my-schema.json',
  },
  {
    expected: 'https://example.com/extensions/sample/schemas/my_schema.json',
    extensionUri: EXTENSION_URI,
    name: 'valid relative path with underscores resolves correctly',
    schema: 'schemas/my_schema.json',
  },
  {
    expected: 'https://example.com/extensions/sample/schemas/v2.json',
    extensionUri: EXTENSION_URI,
    name: 'valid relative path with numbers resolves correctly',
    schema: 'schemas/v2.json',
  },
] as const)('$name', ({ expected, extensionUri, schema }) => {
  expect(GetSchemaLinkUrl.getSchemaLinkUrl(schema, extensionUri)).toBe(expected)
})

test('invalid extension uri returns an empty string', () => {
  const result = GetSchemaLinkUrl.getSchemaLinkUrl('schema.json', 'not a url')
  expect(result).toBe('')
})
