import {mkdir,copyFile} from 'node:fs/promises';
await mkdir(new URL('./public/',import.meta.url),{recursive:true});
await copyFile(new URL('../Asperanza-Studio-2.html',import.meta.url),new URL('./public/index.html',import.meta.url));
console.log('Verified file path copied into the private Worker assets directory.');
