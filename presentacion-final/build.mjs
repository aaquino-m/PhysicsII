import * as esbuild from 'esbuild';
const watch = process.argv.includes('--watch');
const opts = { entryPoints: ['src/main.js'], bundle: true, minify: !watch, format: 'iife', outfile: 'dist/app.js', loader: { '.woff2': 'file', '.woff': 'file', '.ttf': 'file' }, assetNames: 'fonts/[name]-[hash]', target: ['chrome100', 'firefox100', 'safari15'], logLevel: 'info', legalComments: 'none' };
if (watch) { const ctx = await esbuild.context(opts); await ctx.watch(); } else await esbuild.build(opts);
