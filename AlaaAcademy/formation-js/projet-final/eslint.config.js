import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    rules: {
      'no-unused-vars': 'error',
      'eqeqeq': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'no-console': 'off', // on garde console dans ce projet
    },
  },
];
