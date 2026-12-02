const { lstatSync, readdirSync, readFileSync, writeFileSync } = require('fs');
const { join, resolve } = require('path');

const buildReadMe = (packageName) => {
    const name = packageName.replace('@laces/', '');
    return `# ${packageName}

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

Laces is not on npm yet. The packages will be published under the \`@laces\` scope.

Once published, using npm:
\`\`\`sh
// Install full build
$ npm install --save @laces/laces

// Cherry-pick only what you need
$ npm install --save ${packageName}
\`\`\`

Use in Node.js:
\`\`\`js
// Load the full build
const laces = require('@laces/laces')

// Cherry-pick methods for smaller bundles
const ${name} = require('${packageName}')
\`\`\`

To contribute please read the
[contributing guide](https://github.com/walkerrandolphsmith/laces/blob/master/CONTRIBUTING.md) and
[code of conduct](https://github.com/walkerrandolphsmith/laces/blob/master/CODE_OF_CONDUCT.md).


[ci]: https://github.com/walkerrandolphsmith/laces/actions/workflows/ci.yml
[ci-badge]: https://github.com/walkerrandolphsmith/laces/actions/workflows/ci.yml/badge.svg?branch=master

[code-style]: https://github.com/airbnb/javascript
[code-style-badge]: https://img.shields.io/badge/code%20style-airbnb-brightgreen.svg

[license]: https://github.com/walkerrandolphsmith/laces/blob/master/LICENSE.md
[license-badge]: https://img.shields.io/badge/License-MIT-brightgreen.svg
`;
};

const packagesPath = resolve(__dirname, 'packages');

const isDirectory = source => lstatSync(source).isDirectory();

const getDirectories = source => readdirSync(source)
    .map(name => join(source, name))
    .filter(isDirectory)
    .map(path => path.split('/').pop());

const packageDirectories = getDirectories(packagesPath);

packageDirectories.forEach(directory => {
    const packagePath = join(packagesPath, directory);
    const { name } = JSON.parse(readFileSync(join(packagePath, 'package.json'), 'utf8'));
    writeFileSync(join(packagePath, 'README.md'), buildReadMe(name));
});
