import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default defineConfig([
	{
		ignores: ['dist/**', 'coverage/**'],
	},
	{
		files: ['src/**/*.ts'],
		extends: [
			js.configs.recommended,
			tsPlugin.configs['flat/recommended'],
			prettierRecommended,
		],
		rules: {
			'@typescript-eslint/no-unused-vars': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/explicit-function-return-type': 'warn',
			'prettier/prettier': [
				'error',
				{
					singleQuote: true,
					trailingComma: 'all',
					useTabs: true,
					semi: true,
					bracketSpacing: true,
					printWidth: 100,
					endOfLine: 'auto',
				},
			],
		},
	},
]);
