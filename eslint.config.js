import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  { files: ['scripts/**'], languageOptions: { globals: globals.node } },
  {
    // Component chỉ phụ thuộc React để tích hợp được vào mọi dự án
    files: ['src/components/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@mantine/*', 'antd', 'antd/*', '@ant-design/*', '@mui/*'],
              message: 'Component không được phụ thuộc thư viện UI. Dùng thẻ HTML và CSS Modules.',
            },
          ],
        },
      ],
    },
  },
  prettier,
);
