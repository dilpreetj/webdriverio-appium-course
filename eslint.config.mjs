import js from '@eslint/js';
import globals from 'globals';
import { configs as wdio } from 'eslint-plugin-wdio';

export default [
  js.configs.recommended,
  wdio['flat/recommended'],
  { languageOptions: { globals: globals.node } },
  { rules: { 'prefer-const': 'error' } },
];
