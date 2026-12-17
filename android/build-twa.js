// Generates the Android (TWA) project for the questions app with Bubblewrap.
// Usage: node build-twa.js <outDir>
const fs=require('fs'),path=require('path');
const {TwaManifest,TwaGenerator,ConsoleLog}=require('@bubblewrap/core');
(async()=>{
  const out=path.resolve(process.argv[2]||'twa');
  const base=process.env.SITE||'https://abbasshakir993-ctrl.github.io/questions/';
  const wm=JSON.parse(fs.readFileSync(path.join(__dirname,'..','questions','manifest.webmanifest'),'utf8'));
  const m=TwaManifest.fromWebManifestJson(new URL('manifest.webmanifest',base),wm);
  m.packageId='com.abbas.questions';
  m.name='طباعة الأسئلة';m.launcherName='طباعة الأسئلة';
  m.appVersionCode=Number(process.env.VERSION_CODE||1);m.appVersionName=String(m.appVersionCode);
  m.signingKey={path:'/tmp/questions.keystore',alias:'questions'};
  m.fallbackType='customtabs';m.enableNotifications=false;
  if(process.env.ICON_BASE){m.iconUrl=process.env.ICON_BASE+'icon-512.png';m.maskableIconUrl=process.env.ICON_BASE+'icon-maskable-512.png'}
  fs.mkdirSync(out,{recursive:true});
  await new TwaGenerator().createTwaProject(out,m,new ConsoleLog('twa'));
  fs.writeFileSync(path.join(out,'twa-manifest.json'),JSON.stringify(m.toJson(),null,2));
  console.log('generated',out);
})().catch(e=>{console.error(e);process.exit(1)});
