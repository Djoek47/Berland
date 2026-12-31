// node build.mjs REPO : packs public/js into public/b (few files, only the parts of three.js that are used) and points lib/shell.html at them
// Needs esbuild and three installed next to it.
import * as esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import zlib from 'node:zlib'
const repo=path.resolve(process.argv[2]),js=repo+'/public/js',out=repo+'/public/b',three=path.join(path.dirname(fileURLToPath(import.meta.url)),'node_modules/three/src/Three.js')
const swap={name:'three',setup(b){b.onResolve({filter:/three\.module\.min\.js$/},()=>({path:three,sideEffects:false}))}}
const r=await esbuild.build({entryPoints:[js+'/main.js'],bundle:true,splitting:true,format:'esm',minify:true,target:'es2022',outdir:out,entryNames:'[name]-[hash]',chunkNames:'[name]-[hash]',metafile:true,plugins:[swap],legalComments:'none',banner:{js:'/* three.js r180, MIT licence, (c) 2010-2025 three.js authors; edge-adaptive upscaling after AMD FidelityFX FSR 1, MIT licence: see THIRD_PARTY.md */'},write:false,external:['./splat-worker.js']})
const w=await esbuild.build({entryPoints:[js+'/splat-worker.js',js+'/unpack.js'],bundle:true,format:'esm',minify:true,target:'es2022',outdir:out,write:false})
fs.mkdirSync(out,{recursive:true});const files=[...r.outputFiles,...w.outputFiles],keep=new Set(files.map(f=>path.basename(f.path)))
for(const f of fs.readdirSync(out))if(!keep.has(f)&&/^[\w-]+-[A-Z0-9]{8}\.js$/.test(f))fs.unlinkSync(path.join(out,f)) // only packs made by an earlier run
for(const f of files)fs.writeFileSync(f.path,f.contents)
const meta=Object.entries(r.metafile.outputs).map(([k,v])=>({n:path.basename(k),...v})),main=meta.find(m=>m.entryPoint?.endsWith('main.js')),uni=meta.find(m=>m.entryPoint?.endsWith('universe.js')),dep=m=>m.imports.filter(i=>i.kind==='import-statement').map(i=>path.basename(i.path)),live=meta.find(m=>m.entryPoint?.endsWith('live.js'))
const pre=[...new Set([...dep(main),uni.n,...dep(uni),live.n])]
let s=fs.readFileSync(repo+'/lib/shell.html','utf8');s=s.replace(/<link rel="modulepreload"[^>]*>\n/g,'').replace(/(<link rel="preload" href="data\/marks[^>]*>\n)/,(_,a)=>a+pre.map(p=>`<link rel="modulepreload" href="b/${p}">\n`).join('')).replace(/<script type="module" src="[^"]*"><\/script>/,`<script type="module" src="b/${main.n}"></script>`);fs.writeFileSync(repo+'/lib/shell.html',s)
for(const f of files){const g=zlib.gzipSync(f.contents,{level:9}).length,b=zlib.brotliCompressSync(f.contents).length;console.log(path.basename(f.path).padEnd(28),f.contents.length,g,b,pre.includes(path.basename(f.path))||f.path.includes('/main-')?'first':'')}
