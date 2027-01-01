import './prepare.mjs';
import {build,context} from 'esbuild';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
mkdirSync('dist',{recursive:true});
const options={tsconfig:'tsconfig.json',entryPoints:['src/main.tsx'],bundle:true,outdir:'dist/assets',minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},logLevel:'info'};
const html='<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AI × React Native Lab</title><link rel="stylesheet" href="./assets/main.css"></head><body><div id="root"></div><script src="./assets/main.js"></script></body></html>';
writeFileSync('dist/index.html',html);
if(process.argv.includes('--serve')){
 const ctx=await context(options);await ctx.watch();
 const server=await ctx.serve({servedir:'dist',host:'127.0.0.1',port:4173});
 console.log('Dashboard at http://127.0.0.1:'+server.port);
}else{
 await build(options);
 const js=readFileSync('dist/assets/main.js','utf8').replaceAll('</script','<\\/script');
 const css=readFileSync('dist/assets/main.css','utf8');
 writeFileSync('dist/lab-standalone.html',html.replace('<link rel="stylesheet" href="./assets/main.css">',()=>'<style>'+css+'</style>').replace('<script src="./assets/main.js"></script>',()=>'<script>'+js+'</script>'));
}
