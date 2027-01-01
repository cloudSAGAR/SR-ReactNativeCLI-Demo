import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,relative} from 'node:path';
const root=resolve('..');
const records={'CLAUDE.md':readFileSync(resolve(root,'CLAUDE.md'),'utf8')};
function walk(dir){
 for(const entry of readdirSync(dir,{withFileTypes:true})){
  const path=resolve(dir,entry.name);
  if(entry.isDirectory())walk(path);
  else if(entry.name.endsWith('.md'))records[relative(root,path)]=readFileSync(path,'utf8');
 }
}
walk(resolve(root,'docs'));
writeFileSync('src/docs.generated.json',JSON.stringify(records));
