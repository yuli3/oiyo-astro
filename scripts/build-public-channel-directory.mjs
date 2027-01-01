#!/usr/bin/env node
// UI data build only. Google authentication stays in the operations client; internal fields never ship.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const target=new URL('../src/config/public-channels.json',import.meta.url);
const brand=JSON.parse(readFileSync(new URL('../src/config/public-brand.json',import.meta.url),'utf8'));
const args=process.argv.slice(2),input=args[args.indexOf('--input')+1],revision=Number(args[args.indexOf('--revision')+1]);
if(!args.includes('--input')||!input||!args.includes('--revision')||!Number.isInteger(revision)||revision<1)throw Error('Use --input <verified Sheets library export> --revision <version> [--check]');
const raw=readFileSync(input,'utf8'),source=JSON.parse(raw);
if(source.schema!=='oiyo.registry.social-channels/v1'||!Array.isArray(source.channels))throw Error('Unexpected source schema');
const hosts=new Set(['www.youtube.com','youtube.com','www.instagram.com','instagram.com','x.com','github.com']);
const channels=[],seen=new Set();
for(const c of [...source.channels,...brand.socials.filter(c=>['X','GitHub'].includes(c.label)).map(c=>({name:brand.brand,platform:c.label,url:c.url}))]){
 if(!c.url)continue;
 const u=new URL(c.url);
 if(u.protocol!=='https:'||u.username||u.password||!hosts.has(u.hostname)||typeof c.name!=='string'||typeof c.platform!=='string')throw Error('Invalid public channel');
 if(seen.has(c.url))continue;
 seen.add(c.url);channels.push({name:c.name,platform:c.platform,url:c.url});
}
const output=JSON.stringify({schema:'oiyo.public-channel-directory/v1',source:{path:'projects/ops-dashboard/registry/social-channels.json',revision,sha256:createHash('sha256').update(raw).digest('hex')},channels},null,2)+'\n';
if(args.includes('--check')){if(readFileSync(target,'utf8')!==output)throw Error('Public directory differs from verified source');}
else writeFileSync(target,output);
console.log(`${args.includes('--check')?'Checked':'Generated'} ${channels.length} unique public channel URLs; only name/platform/url exported`);
