# [3.3.0](https://github.com/syroegkin/swagger-markdown/compare/v3.2.0...v3.3.0) (2026-11-29)


### Bug Fixes

* show a version which is not a string as JSON in error message ([efc470f](https://github.com/syroegkin/swagger-markdown/commit/efc470fc4f60f4440ef9c84733f8acb09577729d))


### Features

* drop swagger-parser ([8b37a6a](https://github.com/syroegkin/swagger-markdown/commit/8b37a6a158e091d968d04dcbb5f9eb6d8c9a7e67))
* render incomplete documents and newer 3.x versions instead of rejecting them ([1370c3d](https://github.com/syroegkin/swagger-markdown/commit/1370c3d9a1052790a238cf4479c27e5f6a274c32))

# [3.2.0](https://github.com/syroegkin/swagger-markdown/compare/v3.1.2...v3.2.0) (2026-10-20)


### Bug Fixes

* render flasy and object default values ([476bfb5](https://github.com/syroegkin/swagger-markdown/commit/476bfb592e996f0153483a2faab14b47a9bb7b3e))


### Features

* render enums consistently, address duplicated enums display ([d73a08e](https://github.com/syroegkin/swagger-markdown/commit/d73a08eebb03b3fc79867d1b5ba912b195e92d7d))

## [3.1.2](https://github.com/syroegkin/swagger-markdown/compare/v3.1.1...v3.1.2) (2026-10-20)


### Bug Fixes

* exception typo ([8cd6d68](https://github.com/syroegkin/swagger-markdown/commit/8cd6d68a53d5816f2e2dad52b6ab584aff68f51d))
* support arrays with no items ([8e6ded6](https://github.com/syroegkin/swagger-markdown/commit/8e6ded67212a5fa393e1bff618d4683c3a090548))
* support null values in the document ([5c2f2f7](https://github.com/syroegkin/swagger-markdown/commit/5c2f2f784cfd9f4a90f9d43b6be7847a3b59836a)), closes [#64](https://github.com/syroegkin/swagger-markdown/issues/64) [#213](https://github.com/syroegkin/swagger-markdown/issues/213)

## [3.1.1](https://github.com/syroegkin/swagger-markdown/compare/v3.1.0...v3.1.1) (2026-03-25)


### Bug Fixes

* fix array of objects presentation ([9d5eab2](https://github.com/syroegkin/swagger-markdown/commit/9d5eab27715003a81cbc8a8c7ab4a772142ab704)), closes [#220](https://github.com/syroegkin/swagger-markdown/issues/220)
* make openapi documents valid, fix warnings ([363d824](https://github.com/syroegkin/swagger-markdown/commit/363d824371aa9b0344d9c50c4574804ced537ef9))

# [3.1.0](https://github.com/syroegkin/swagger-markdown/compare/v3.0.0...v3.1.0) (2026-03-22)


### Bug Fixes

* fix list spaces in the infro block ([8b92ea0](https://github.com/syroegkin/swagger-markdown/commit/8b92ea033796c921947c893ebf88718bf7bf880f))
* fix markdown line, so it supports null-ish values without crashing ([14baca3](https://github.com/syroegkin/swagger-markdown/commit/14baca30a06a9013fcd72cea6fa439299908e767)), closes [#221](https://github.com/syroegkin/swagger-markdown/issues/221)
* fix shema/path linmks collisions ([a53a148](https://github.com/syroegkin/swagger-markdown/commit/a53a14885b1d6f453fd127a97a813729f0a24dc2))
* fix typo in info transformer ([b20f23d](https://github.com/syroegkin/swagger-markdown/commit/b20f23d89f3283285f7f476cd65ec01947bfc99c))
* remove pesky regex ([dad1bad](https://github.com/syroegkin/swagger-markdown/commit/dad1bade9fb3c5ce43899d5691c80e03f0acf5a9))
* render Request Body table with two columns (Required, Schema) ([6190bc8](https://github.com/syroegkin/swagger-markdown/commit/6190bc871cb7f194d2e7b30802a82e93ea476f18))


### Features

* 3.1 support, null guards, license fix ([52b1587](https://github.com/syroegkin/swagger-markdown/commit/52b1587d0c8774dde9b0e9004563c1c0d6d1549e))
* add deprecated parameters support for 3.* versions ([37a722a](https://github.com/syroegkin/swagger-markdown/commit/37a722a9475600bb48a7eec07853466ce4013579))
* add missing oneOf and anyOf compositions for 3.* versions ([f3a510b](https://github.com/syroegkin/swagger-markdown/commit/f3a510bcc3722b1e1c86ea36010cd04242a35025))
* add mutualTLS to the security schema ([1bef5c3](https://github.com/syroegkin/swagger-markdown/commit/1bef5c3e43f008f63ddf7430847f71fcbeb33721))
* add parameters explode support ([c5784c4](https://github.com/syroegkin/swagger-markdown/commit/c5784c43fc5c3032fda0d121e51216d0ade8b396))
* add read-only and write-only properties support ([417d764](https://github.com/syroegkin/swagger-markdown/commit/417d7643042007afe50c8e43327d544fbdad6d2b))
* add server section for v3.* ([a05523b](https://github.com/syroegkin/swagger-markdown/commit/a05523b9e525a6ab99a9f53b7812ae5b1ed917de))
* add spdx type for the licenses (3.1 only) ([0f33e0a](https://github.com/syroegkin/swagger-markdown/commit/0f33e0a9aee405a2006c4d8eb5946f70a4d74685))
* add summary support vor version 3.1 ([e867c80](https://github.com/syroegkin/swagger-markdown/commit/e867c809ffabdbd0513b950d9c060e51c0efc4e0))
* add webhooks for v3.1 ([4b68f66](https://github.com/syroegkin/swagger-markdown/commit/4b68f6649918ebe961af6e0fc74091487c568a4f))
* documentV31 transformer, request body table fix, typed helpers ([c776abc](https://github.com/syroegkin/swagger-markdown/commit/c776abcfb189e88ad80289244b6b3f19dfbf8cf5))
* prepare for v3.1, add guards and rearrange transformers ([73b6680](https://github.com/syroegkin/swagger-markdown/commit/73b6680668d9f5d89134a16ac1fe132373610c09))
* support deprecation in the schemas for v3.* ([59d9139](https://github.com/syroegkin/swagger-markdown/commit/59d9139cc29d14505b5e0e0fe5ece2b91b5806e4))
* support the callback section for v3.* ([01c0127](https://github.com/syroegkin/swagger-markdown/commit/01c012737dc998f9ac23980830544c07279a3ec3))
* v3 add nullable type ([b8ec7d5](https://github.com/syroegkin/swagger-markdown/commit/b8ec7d56088d67e37c7dc12e25a8d56284cbd1b0))

# [3.0.0](https://github.com/syroegkin/swagger-markdown/compare/v2.3.2...v3.0.0) (2025-08-09)


### Bug Fixes

* remove markdownlint dependency ([cb6e5a3](https://github.com/syroegkin/swagger-markdown/commit/cb6e5a3ce3405d08f5f3f8692fc896282f203228))
* tune md test to respect all versions ([11d9e39](https://github.com/syroegkin/swagger-markdown/commit/11d9e3971ee552db287d8b97310033962fdbe6d5))
* unify headers ([cb19331](https://github.com/syroegkin/swagger-markdown/commit/cb19331ab3fcdff8b717a7703cb8bcaacc3eab94))
* update examples ([1e7f973](https://github.com/syroegkin/swagger-markdown/commit/1e7f973e2c398282537f2b31481df4add70575ce))


### Features

* add fenced code block for md string class ([04ec0d0](https://github.com/syroegkin/swagger-markdown/commit/04ec0d0d60c69a36a819bf98bb40bc55a7f30506))
* add requiest body ([dd19353](https://github.com/syroegkin/swagger-markdown/commit/dd19353d3c20b5be3cef17957bbb2c9acf031391))
* add security definitions trransformers ([5589660](https://github.com/syroegkin/swagger-markdown/commit/55896607dbf19f882f96cfcbce43824ceac225d4))
* **linkobject:** add process link function to process link objects ([c1d89af](https://github.com/syroegkin/swagger-markdown/commit/c1d89afcd0c16e01153b278beed35772e302ef34))
* process schemas ([0c2707e](https://github.com/syroegkin/swagger-markdown/commit/0c2707efe9e158eacaa8257cc7b2f1f65f370a94))
* show parameters ([e3cc8d0](https://github.com/syroegkin/swagger-markdown/commit/e3cc8d044c680ff65e0b92808a78855f5e11d933))
* split more v3 and v2, add responses and models to v3 ([da18994](https://github.com/syroegkin/swagger-markdown/commit/da18994f7113425f43c52532c46eb2ad9d1aafff))
* **update dependecny:** upgrade minimal node version to 20, upgrade openapi parser ([37650d0](https://github.com/syroegkin/swagger-markdown/commit/37650d0fdfbb751dbaa4b3a97ed0cfb5914c6cf3))
* **v3:** extract common functions for v2 and 3 ([9753b15](https://github.com/syroegkin/swagger-markdown/commit/9753b150650047cae4328d9b068feab1a683c8a8))


### BREAKING CHANGES

* **update dependecny:** the minimal node version is 20

# [3.0.0-beta.1](https://github.com/syroegkin/swagger-markdown/compare/v2.3.2...v3.0.0-beta.1) (2025-08-07)


### Bug Fixes

* tune md test to respect all versions ([11d9e39](https://github.com/syroegkin/swagger-markdown/commit/11d9e3971ee552db287d8b97310033962fdbe6d5))
* unify headers ([cb19331](https://github.com/syroegkin/swagger-markdown/commit/cb19331ab3fcdff8b717a7703cb8bcaacc3eab94))
* update examples ([1e7f973](https://github.com/syroegkin/swagger-markdown/commit/1e7f973e2c398282537f2b31481df4add70575ce))


### Features

* add fenced code block for md string class ([04ec0d0](https://github.com/syroegkin/swagger-markdown/commit/04ec0d0d60c69a36a819bf98bb40bc55a7f30506))
* add requiest body ([dd19353](https://github.com/syroegkin/swagger-markdown/commit/dd19353d3c20b5be3cef17957bbb2c9acf031391))
* add security definitions trransformers ([5589660](https://github.com/syroegkin/swagger-markdown/commit/55896607dbf19f882f96cfcbce43824ceac225d4))
* **linkobject:** add process link function to process link objects ([c1d89af](https://github.com/syroegkin/swagger-markdown/commit/c1d89afcd0c16e01153b278beed35772e302ef34))
* process schemas ([0c2707e](https://github.com/syroegkin/swagger-markdown/commit/0c2707efe9e158eacaa8257cc7b2f1f65f370a94))
* show parameters ([e3cc8d0](https://github.com/syroegkin/swagger-markdown/commit/e3cc8d044c680ff65e0b92808a78855f5e11d933))
* split more v3 and v2, add responses and models to v3 ([da18994](https://github.com/syroegkin/swagger-markdown/commit/da18994f7113425f43c52532c46eb2ad9d1aafff))
* **update dependecny:** upgrade minimal node version to 20, upgrade openapi parser ([37650d0](https://github.com/syroegkin/swagger-markdown/commit/37650d0fdfbb751dbaa4b3a97ed0cfb5914c6cf3))
* **v3:** extract common functions for v2 and 3 ([9753b15](https://github.com/syroegkin/swagger-markdown/commit/9753b150650047cae4328d9b068feab1a683c8a8))


### BREAKING CHANGES

* **update dependecny:** the minimal node version is 20

## [2.3.2](https://github.com/syroegkin/swagger-markdown/compare/v2.3.1...v2.3.2) (2024-05-26)


### Bug Fixes

* package.json & package-lock.json to reduce vulnerabilities ([4ee40e1](https://github.com/syroegkin/swagger-markdown/commit/4ee40e149d07c0013f09332ff797eddb16d1c2ef))

## [2.3.1](https://github.com/syroegkin/swagger-markdown/compare/v2.3.0...v2.3.1) (2023-11-11)


### Bug Fixes

* **chore:** technical release dependencies upgrade ([230e6b6](https://github.com/syroegkin/swagger-markdown/commit/230e6b67c40a3851e649622b5a69891d472b3492))

# [2.3.0](https://github.com/syroegkin/swagger-markdown/compare/v2.2.1...v2.3.0) (2023-04-30)


### Features

* **headers:** show headers in the response when present ([3f02648](https://github.com/syroegkin/swagger-markdown/commit/3f02648d1e937e0db7ae0fc8c4155ab7e7c125d3))
* **readability:** improve readability by inserting horizontal lines between blocks ([94f17ab](https://github.com/syroegkin/swagger-markdown/commit/94f17abfac5517afd931c5f66f68841a62412c2f))

## [2.2.1](https://github.com/syroegkin/swagger-markdown/compare/v2.2.0...v2.2.1) (2023-04-14)


### Bug Fixes

* correct problem of broken build caused by scattered files in multiple directories ([fdac96c](https://github.com/syroegkin/swagger-markdown/commit/fdac96c8220888f1cc70dd53e8151d66fe32ef47)), closes [#169](https://github.com/syroegkin/swagger-markdown/issues/169)

# [2.2.0](https://github.com/syroegkin/swagger-markdown/compare/v2.1.0...v2.2.0) (2023-04-14)


### Features

* **schemes:** display schemes if present in the path ([bbf610a](https://github.com/syroegkin/swagger-markdown/commit/bbf610a80e8d5f3f7f47d2da56d247dd2e865a6e))

# [2.1.0](https://github.com/syroegkin/swagger-markdown/compare/v2.0.1...v2.1.0) (2023-04-07)


### Features

* **deprecated:** respect deprecated flag in the path description ([c3466df](https://github.com/syroegkin/swagger-markdown/commit/c3466dfa7feb054893f5ee9036a6e3665fb9dd27))
* **externaldocs:** support external docs in the path ([8fee911](https://github.com/syroegkin/swagger-markdown/commit/8fee9116a0542ef1cb4a1b4aea5a45d6dd0b90d8))
* **schemes:** add schemes to the document ([7963c18](https://github.com/syroegkin/swagger-markdown/commit/7963c182951a621870c13e7c522dc89dd0f24f85))
* **schemes:** make schemes in bold ([b0877c1](https://github.com/syroegkin/swagger-markdown/commit/b0877c1f4bc068037f324edad95d2c738eeb430e))

## [2.0.1](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0...v2.0.1) (2023-03-07)


### Bug Fixes

* **validation:** add additional validations ([73aeaf8](https://github.com/syroegkin/swagger-markdown/commit/73aeaf81e6038a0078fdda23bf74e14712f52fa1)), closes [#198](https://github.com/syroegkin/swagger-markdown/issues/198)

# [2.0.0](https://github.com/syroegkin/swagger-markdown/compare/v1.4.6...v2.0.0) (2022-12-27)


### Bug Fixes

* **argparse:** fix argparse to respect the recent version ([2b71a91](https://github.com/syroegkin/swagger-markdown/commit/2b71a91814309d66b049e94d929e9a381bfed93a))
* **build:** fix binary build ([13e0051](https://github.com/syroegkin/swagger-markdown/commit/13e0051094511231b94cdd4e15773220e2e2ae1c))
* **build:** introduce webpack for the binary build ([f94b1e0](https://github.com/syroegkin/swagger-markdown/commit/f94b1e08075c5ca7fa2f5e332af391977f8e50cc))
* **build:** make it one single file so it will work as a binary ([df6b03e](https://github.com/syroegkin/swagger-markdown/commit/df6b03ef84ff2a5436dee643bdb2f51bdc6cca14))
* **build:** retire webpack after a long serve ([7b43a4f](https://github.com/syroegkin/swagger-markdown/commit/7b43a4fac9485f3977127a97fcd1bc85b6cdf9ad))
* **datatypes:** use md class instead of direct markup ([77785cb](https://github.com/syroegkin/swagger-markdown/commit/77785cb1c9b9e9e5be2ea75b8b7312ce4b5dcf18))
* **definitions:** use md classes instead of direct markdown ([7388984](https://github.com/syroegkin/swagger-markdown/commit/738898405d2c15c0ff95830bf355f7c65b3c51b9))
* **dummy:** dummy commit to re-run semantic-release job ([6efe709](https://github.com/syroegkin/swagger-markdown/commit/6efe7098daf7535928fcabcaf1f4a48cbde21676))
* **examples:** fix examples table headers ([5748eea](https://github.com/syroegkin/swagger-markdown/commit/5748eea523949eba3f659d69c3f00254dc15bb92))
* **examples:** update examples to have nicer tables for securiry definitions ([1d7435b](https://github.com/syroegkin/swagger-markdown/commit/1d7435b8f5711c235f451a69b60f05a723cea25d))
* fix export name ([180485a](https://github.com/syroegkin/swagger-markdown/commit/180485a9841a77852b44bc5bf41ffc9d00637580))
* include files with types ([391dbc7](https://github.com/syroegkin/swagger-markdown/commit/391dbc792be2a14498154d96ebb440638c6ad808))
* **instagram:** fix instagram yaml specs ([1a5d0c2](https://github.com/syroegkin/swagger-markdown/commit/1a5d0c24bdbd0e3f025cd6ab17ac400fdd940a76))
* markdownlint is in use ([da46f0a](https://github.com/syroegkin/swagger-markdown/commit/da46f0a881a5fbb2bb81c3b09ef92673ff27159f))
* **pathparameters:** path parameters to use md class instead of direct markup ([a62a3b7](https://github.com/syroegkin/swagger-markdown/commit/a62a3b7b7c059be3c32018c39bf7e5b61a60eab4))
* **paths:** use md class instead of direct markup ([746babb](https://github.com/syroegkin/swagger-markdown/commit/746babbed8019856b72a9d1e4c2d5ec8a2cf74af))
* **patresponses:** make path responses use md class instead of direct markup ([07063ac](https://github.com/syroegkin/swagger-markdown/commit/07063ac7c8081790694837a1500f45620d65732d))
* **references:** fix partialr dereference ([f1bcc7f](https://github.com/syroegkin/swagger-markdown/commit/f1bcc7f6cb2b65f9a3a335c15647409fa0f80883))
* **securitydefinitions:** use md class instead of direct header hashes ([7f9d373](https://github.com/syroegkin/swagger-markdown/commit/7f9d37376dc960b5eca7b310fa2b5f537a8e8690))
* **security:** security to use md classes instead of direct markdown ([ef886cc](https://github.com/syroegkin/swagger-markdown/commit/ef886ccb4c1af7396960f59d68a4a51fd4cf05c3))
* **tables:** make number of dashes to match header length ([73b6182](https://github.com/syroegkin/swagger-markdown/commit/73b61826b90d111726f631d2187c50c729e6a236))


### Code Refactoring

* **filenames:** rename main files to make it expose an api in the future ([44fc7fc](https://github.com/syroegkin/swagger-markdown/commit/44fc7fcb55beafd60573cf874f7dc66c41dfde6d))


### Features

* add ts-node ([0b12ae3](https://github.com/syroegkin/swagger-markdown/commit/0b12ae37c5083af805369bcaf68cc1c60170c16a))
* contact -> typescript ([9426bc5](https://github.com/syroegkin/swagger-markdown/commit/9426bc5311cdfa2d23b135dbbbd7f41a03c224a8))
* **force-version:** add temporary solution for v3 documents ([1160f4e](https://github.com/syroegkin/swagger-markdown/commit/1160f4e5505d4c9e02cfb100a2bae5c99afd57ed))
* make examples to typescript ([856f4d4](https://github.com/syroegkin/swagger-markdown/commit/856f4d4dbc0b259a2151bc012279e2eaae84fd37))
* **mdstring:** add concat method, which allows to concatenate strings and mdstrings ([764c59f](https://github.com/syroegkin/swagger-markdown/commit/764c59f3d9effd39b643f5d0976d1464ecbd3d31))
* **mdstring:** add length property ([9b6f331](https://github.com/syroegkin/swagger-markdown/commit/9b6f331a0eeb72d42f6ca425b3ed729cfdfc69f1))
* **schema:** improve schema representations for an objects ([e1c477d](https://github.com/syroegkin/swagger-markdown/commit/e1c477d69bb5567da7f148204d7872f63315333d)), closes [#130](https://github.com/syroegkin/swagger-markdown/issues/130)
* **tags:** group paths by tags if provided ([4a38ad6](https://github.com/syroegkin/swagger-markdown/commit/4a38ad6638be216c13cfd1076449017b7f952b04)), closes [#188](https://github.com/syroegkin/swagger-markdown/issues/188)
* **typescript:** turn it to ts ([8d51e84](https://github.com/syroegkin/swagger-markdown/commit/8d51e8433b253850b786f81fff14ae2a46659b3b))
* **version:** detect document version ([a1087a7](https://github.com/syroegkin/swagger-markdown/commit/a1087a7c825db76ea4df345b44058a2a84475fdf))


### BREAKING CHANGES

* **filenames:** the main executable file has been renamed, index.js is now swagger-markdown.js. no
changes if used via npx (npx swagger-markdown). may not work with browser implementations tho
* **version:** It won't process document with newer syntax, it requires now to have the document
version specified
* **typescript:** start to rewrite code to ts so it will be maintainable

# [2.0.0-beta.15](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.14...v2.0.0-beta.15) (2022-12-27)


### Features

* **force-version:** add temporary solution for v3 documents ([1160f4e](https://github.com/syroegkin/swagger-markdown/commit/1160f4e5505d4c9e02cfb100a2bae5c99afd57ed))

# [2.0.0-beta.14](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.13...v2.0.0-beta.14) (2022-12-27)


### Bug Fixes

* **instagram:** fix instagram yaml specs ([1a5d0c2](https://github.com/syroegkin/swagger-markdown/commit/1a5d0c24bdbd0e3f025cd6ab17ac400fdd940a76))

# [2.0.0-beta.13](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.12...v2.0.0-beta.13) (2022-12-27)


### Features

* **tags:** group paths by tags if provided ([4a38ad6](https://github.com/syroegkin/swagger-markdown/commit/4a38ad6638be216c13cfd1076449017b7f952b04)), closes [#188](https://github.com/syroegkin/swagger-markdown/issues/188)

# [2.0.0-beta.12](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.11...v2.0.0-beta.12) (2022-12-26)


### Bug Fixes

* **build:** retire webpack after a long serve ([7b43a4f](https://github.com/syroegkin/swagger-markdown/commit/7b43a4fac9485f3977127a97fcd1bc85b6cdf9ad))

# [2.0.0-beta.11](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.10...v2.0.0-beta.11) (2022-12-26)


### Bug Fixes

* **build:** fix binary build ([13e0051](https://github.com/syroegkin/swagger-markdown/commit/13e0051094511231b94cdd4e15773220e2e2ae1c))

# [2.0.0-beta.10](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.9...v2.0.0-beta.10) (2022-12-26)


### Bug Fixes

* **build:** introduce webpack for the binary build ([f94b1e0](https://github.com/syroegkin/swagger-markdown/commit/f94b1e08075c5ca7fa2f5e332af391977f8e50cc))

# [2.0.0-beta.9](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.8...v2.0.0-beta.9) (2022-12-26)


### Bug Fixes

* **build:** make it one single file so it will work as a binary ([df6b03e](https://github.com/syroegkin/swagger-markdown/commit/df6b03ef84ff2a5436dee643bdb2f51bdc6cca14))

# [2.0.0-beta.8](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.7...v2.0.0-beta.8) (2022-12-26)


### Code Refactoring

* **filenames:** rename main files to make it expose an api in the future ([44fc7fc](https://github.com/syroegkin/swagger-markdown/commit/44fc7fcb55beafd60573cf874f7dc66c41dfde6d))


### BREAKING CHANGES

* **filenames:** the main executable file has been renamed, index.js is now swagger-markdown.js. no
changes if used via npx (npx swagger-markdown). may not work with browser implementations tho

# [2.0.0-beta.7](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.6...v2.0.0-beta.7) (2022-12-25)


### Features

* **schema:** improve schema representations for an objects ([e1c477d](https://github.com/syroegkin/swagger-markdown/commit/e1c477d69bb5567da7f148204d7872f63315333d)), closes [#130](https://github.com/syroegkin/swagger-markdown/issues/130)

# [2.0.0-beta.6](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.5...v2.0.0-beta.6) (2022-12-25)


### Bug Fixes

* **definitions:** use md classes instead of direct markdown ([7388984](https://github.com/syroegkin/swagger-markdown/commit/738898405d2c15c0ff95830bf355f7c65b3c51b9))
* **examples:** update examples to have nicer tables for securiry definitions ([1d7435b](https://github.com/syroegkin/swagger-markdown/commit/1d7435b8f5711c235f451a69b60f05a723cea25d))
* **security:** security to use md classes instead of direct markdown ([ef886cc](https://github.com/syroegkin/swagger-markdown/commit/ef886ccb4c1af7396960f59d68a4a51fd4cf05c3))

# [2.0.0-beta.5](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.4...v2.0.0-beta.5) (2022-12-24)


### Bug Fixes

* **patresponses:** make path responses use md class instead of direct markup ([07063ac](https://github.com/syroegkin/swagger-markdown/commit/07063ac7c8081790694837a1500f45620d65732d))


### Features

* **mdstring:** add concat method, which allows to concatenate strings and mdstrings ([764c59f](https://github.com/syroegkin/swagger-markdown/commit/764c59f3d9effd39b643f5d0976d1464ecbd3d31))

# [2.0.0-beta.4](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.3...v2.0.0-beta.4) (2022-12-24)


### Bug Fixes

* **examples:** fix examples table headers ([5748eea](https://github.com/syroegkin/swagger-markdown/commit/5748eea523949eba3f659d69c3f00254dc15bb92))
* **pathparameters:** path parameters to use md class instead of direct markup ([a62a3b7](https://github.com/syroegkin/swagger-markdown/commit/a62a3b7b7c059be3c32018c39bf7e5b61a60eab4))
* **tables:** make number of dashes to match header length ([73b6182](https://github.com/syroegkin/swagger-markdown/commit/73b61826b90d111726f631d2187c50c729e6a236))

# [2.0.0-beta.3](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2022-12-24)


### Bug Fixes

* **dummy:** dummy commit to re-run semantic-release job ([6efe709](https://github.com/syroegkin/swagger-markdown/commit/6efe7098daf7535928fcabcaf1f4a48cbde21676))

# [2.0.0-beta.2](https://github.com/syroegkin/swagger-markdown/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2022-12-24)


### Bug Fixes

* **datatypes:** use md class instead of direct markup ([77785cb](https://github.com/syroegkin/swagger-markdown/commit/77785cb1c9b9e9e5be2ea75b8b7312ce4b5dcf18))
* **paths:** use md class instead of direct markup ([746babb](https://github.com/syroegkin/swagger-markdown/commit/746babbed8019856b72a9d1e4c2d5ec8a2cf74af))
* **securitydefinitions:** use md class instead of direct header hashes ([7f9d373](https://github.com/syroegkin/swagger-markdown/commit/7f9d37376dc960b5eca7b310fa2b5f537a8e8690))


### Features

* **mdstring:** add length property ([9b6f331](https://github.com/syroegkin/swagger-markdown/commit/9b6f331a0eeb72d42f6ca425b3ed729cfdfc69f1))

# [2.0.0-beta.1](https://github.com/syroegkin/swagger-markdown/compare/v1.4.4...v2.0.0-beta.1) (2022-05-22)


### Bug Fixes

* **argparse:** fix argparse to respect the recent version ([2b71a91](https://github.com/syroegkin/swagger-markdown/commit/2b71a91814309d66b049e94d929e9a381bfed93a))
* fix export name ([180485a](https://github.com/syroegkin/swagger-markdown/commit/180485a9841a77852b44bc5bf41ffc9d00637580))
* include files with types ([391dbc7](https://github.com/syroegkin/swagger-markdown/commit/391dbc792be2a14498154d96ebb440638c6ad808))
* markdownlint is in use ([da46f0a](https://github.com/syroegkin/swagger-markdown/commit/da46f0a881a5fbb2bb81c3b09ef92673ff27159f))
* **references:** fix partialr dereference ([f1bcc7f](https://github.com/syroegkin/swagger-markdown/commit/f1bcc7f6cb2b65f9a3a335c15647409fa0f80883))


### Features

* add ts-node ([0b12ae3](https://github.com/syroegkin/swagger-markdown/commit/0b12ae37c5083af805369bcaf68cc1c60170c16a))
* contact -> typescript ([9426bc5](https://github.com/syroegkin/swagger-markdown/commit/9426bc5311cdfa2d23b135dbbbd7f41a03c224a8))
* make examples to typescript ([856f4d4](https://github.com/syroegkin/swagger-markdown/commit/856f4d4dbc0b259a2151bc012279e2eaae84fd37))
* **typescript:** turn it to ts ([8d51e84](https://github.com/syroegkin/swagger-markdown/commit/8d51e8433b253850b786f81fff14ae2a46659b3b))
* **version:** detect document version ([a1087a7](https://github.com/syroegkin/swagger-markdown/commit/a1087a7c825db76ea4df345b44058a2a84475fdf))


### BREAKING CHANGES

* **version:** It won't process document with newer syntax, it requires now to have the document
version specified
* **typescript:** start to rewrite code to ts so it will be maintainable

## [1.4.4](https://github.com/syroegkin/swagger-markdown/compare/v1.4.3...v1.4.4) (2021-11-07)


### Bug Fixes

* replace map with forEach ([a0f07ba](https://github.com/syroegkin/swagger-markdown/commit/a0f07bad543a893729e8f754a8687acda199a827))

## [1.4.3](https://github.com/syroegkin/swagger-markdown/compare/v1.4.2...v1.4.3) (2020-10-04)


### Bug Fixes

* fix dot issue with anchor ([77f11f5](https://github.com/syroegkin/swagger-markdown/commit/77f11f5ac7f4ddbed4b0859867fd147eba16354e)), closes [#152](https://github.com/syroegkin/swagger-markdown/issues/152)

## [1.4.2](https://github.com/syroegkin/swagger-markdown/compare/v1.4.1...v1.4.2) (2020-07-19)


### Bug Fixes

* **partiallydereference:** must use Object.assign as spread wont make it go through during the build ([7e28af0](https://github.com/syroegkin/swagger-markdown/commit/7e28af028eeea85f2bebcce335dba1c9254c416a))

## [1.4.1](https://github.com/syroegkin/swagger-markdown/compare/v1.4.0...v1.4.1) (2020-07-19)


### Bug Fixes

* **partiallyDereference:** shallow copy node ([c7f3564](https://github.com/syroegkin/swagger-markdown/commit/c7f3564d7baad6c575ceb307471fc4efad578fa8))

# [1.4.0](https://github.com/syroegkin/swagger-markdown/compare/v1.3.0...v1.4.0) (2020-07-04)


### Bug Fixes

* escape pipe character in text ([463e9ff](https://github.com/syroegkin/swagger-markdown/commit/463e9ff29dddbc90a68ded5e6f070ca234f61168))


### Features

* prettify narkdown documents ([47e1352](https://github.com/syroegkin/swagger-markdown/commit/47e13526aef31e97c2823f40250e86c84d0b8da8))

# [1.3.0](https://github.com/syroegkin/swagger-markdown/compare/v1.2.0...v1.3.0) (2020-07-03)


### Features

* append schema example and enum values to description ([766f20f](https://github.com/syroegkin/swagger-markdown/commit/766f20fab2bcb314249e01c6ccca84d19032968e))
* show examples for path and model definitions ([37d62b5](https://github.com/syroegkin/swagger-markdown/commit/37d62b565ce7b95ebefd3f4f0aefb58db67b7f60))
* use swagger-parser to resolve $refs ([6dfc6cc](https://github.com/syroegkin/swagger-markdown/commit/6dfc6ccc90bca22f314f5feae97522711ddc5a54))

# [1.2.0](https://github.com/syroegkin/swagger-markdown/compare/v1.1.7...v1.2.0) (2019-06-24)


### Features

* resolve multiple properties with allOf ([9fae4dc](https://github.com/syroegkin/swagger-markdown/commit/9fae4dc))

## [1.0.1](https://github.com/syroegkin/swagger-markdown/compare/v1.0.0...v1.0.1) (2019-06-01)


### Bug Fixes

* force release (hack) ([ae48f63](https://github.com/syroegkin/swagger-markdown/commit/ae48f63))

# 1.1.6 (2019-06-01)


### Bug Fixes

* package.json to reduce vulnerabilities ([422e0f0](https://github.com/syroegkin/swagger-markdown/commit/422e0f0))
* security types should handle objects ([9189823](https://github.com/syroegkin/swagger-markdown/commit/9189823))
* **definitions:** avoid undefined ([714c912](https://github.com/syroegkin/swagger-markdown/commit/714c912))
* **definitions:** Replace newlines with spaces in table ([ad72a3b](https://github.com/syroegkin/swagger-markdown/commit/ad72a3b))
* **package:** change gitlab plugin to github ([d8e6b49](https://github.com/syroegkin/swagger-markdown/commit/d8e6b49))
