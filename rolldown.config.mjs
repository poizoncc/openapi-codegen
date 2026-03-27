import { defineConfig } from 'rolldown';
import { readFileSync } from 'fs';
import handlebars from 'handlebars';
import { dirname, extname, resolve } from 'path';

const { precompile } = handlebars;

/**
 * Custom plugin to parse handlebar imports and precompile
 * the template on the fly. This reduces runtime by about
 * half on large projects.
 */
const handlebarsPlugin = () => ({
    name: 'handlebars',
    resolveId: (file, importer) => {
        if (extname(file) === '.hbs') {
            return resolve(dirname(importer), file);
        }
        return null;
    },
    load: file => {
        if (extname(file) === '.hbs') {
            const template = readFileSync(file, 'utf8').toString().trim();
            const templateSpec = precompile(template, {
                strict: true,
                noEscape: true,
                preventIndent: true,
                knownHelpersOnly: true,
                knownHelpers: {
                    ifdef: true,
                    equals: true,
                    notEquals: true,
                    containsSpaces: true,
                    union: true,
                    intersection: true,
                    enumerator: true,
                    escapeComment: true,
                    escapeDescription: true,
                    camelCase: true,
                },
            });
            return `export default ${templateSpec};`;
        }
        return null;
    },
});

const isProduction = process.env.NODE_ENV === 'production';

export default defineConfig({
    input: './src/index.ts',
    output: {
        exports: 'named',
        file: './dist/index.js',
        format: 'cjs',
        minify: isProduction,
    },
    external: ['@apidevtools/json-schema-ref-parser', 'camelcase', 'commander', 'fs-extra', 'handlebars'],
    plugins: [handlebarsPlugin()],
});
