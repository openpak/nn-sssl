const js = require('@eslint/js');
const globals = require('globals');
const legacy = require('./.eslintrc.json');

module.exports = [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: legacy.parserOptions.ecmaVersion,
			sourceType: 'commonjs',
			globals: globals.node
		},
		rules: legacy.rules
	}
];
