import * as ResEdit from 'resedit';
import fs from 'fs';
const exePath=process.argv[2];
const exe=ResEdit.NtExecutable.from(fs.readFileSync(exePath),{ignoreCert:true});
const res=ResEdit.NtExecutableResource.from(exe);
const iconFile=ResEdit.Data.IconFile.from(fs.readFileSync('app/icon.ico'));
const groups=ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
const gid=groups.length?groups[0].id:1, lang=groups.length?groups[0].lang:1033;
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries,gid,lang,iconFile.icons.map(i=>i.data));
const vi=ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
if(vi){vi.setStringValues({lang:1033,codepage:1200},{FileDescription:'도레미파 반편성 도우미',ProductName:'도레미파',CompanyName:'긍정빛나비쌤',OriginalFilename:'도레미파.exe'});vi.outputToResourceEntries(res.entries);}
res.outputResource(exe);
fs.writeFileSync(exePath,Buffer.from(exe.generate()));
console.log('icon set');
