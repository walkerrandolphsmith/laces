# Laces

<div style="display:flex;align-items:center;padding-bottom: 20px;">
    <img
        alt="Logo"
        width="40px"
        src="https://raw.githubusercontent.com/walkerrandolphsmith/laces/master/docs/static/logo.png"
    />
    <span style="padding-left: 5px;">
        Laces is a modern JavaScript string utility library providing modularity and ease of use.
    </span>
</div>




<div class="social-buttons">
    <a href="https://github.com/walkerrandolphsmith/laces" class="btn gh-follow-btn">
        <i></i>
        <span class="label">Follow @laces</span>
    </a>
    <a href="https://github.com/walkerrandolphsmith/laces" class="btn gh-follow-btn">
        <i></i>
        <span class="label">Star</span>
    </a>
</div>
<br>

[![License: MIT][license-badge]][license]
[![Build Status][ci-badge]][ci]
[![Code Style][code-style-badge]][code-style]

### Installation  

Laces is not on npm yet. The packages will be published under the `@laces` scope.

Once published, using npm:
```sh
// Install full build
$ npm install --save @laces/laces

// Cherry-pick only what you need
$ npm install --save @laces/toSnakeCase
```

Use in Node.js: 
```js
// Load the full build
const laces = require('@laces/laces')

// Cherry-pick methods for smaller bundles
const toSnakeCase = require('@laces/toSnakeCase')
```

Until then, clone the repository to try it.
Install needs [Yarn 1](https://classic.yarnpkg.com/) on your path, because it links the packages with lerna.
```sh
$ git clone https://github.com/walkerrandolphsmith/laces.git
$ cd laces
$ npm install
```

To contribute please read the
[contributing guide](https://github.com/walkerrandolphsmith/laces/blob/master/CONTRIBUTING.md) and
[code of conduct](https://github.com/walkerrandolphsmith/laces/blob/master/CODE_OF_CONDUCT.md)

[ci]: https://github.com/walkerrandolphsmith/laces/actions/workflows/ci.yml
[ci-badge]: https://github.com/walkerrandolphsmith/laces/actions/workflows/ci.yml/badge.svg?branch=master

[code-style]: https://github.com/airbnb/javascript
[code-style-badge]: https://img.shields.io/badge/code%20style-airbnb-brightgreen.svg

[license]: https://github.com/walkerrandolphsmith/laces/blob/master/LICENSE.md
[license-badge]: https://img.shields.io/badge/License-MIT-brightgreen.svg
