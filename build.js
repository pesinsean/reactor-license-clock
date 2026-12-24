// Copies data/licenses.csv into licenses.js. Run: node build.js
const fs=require('fs'),r=fs.readFileSync(__dirname+'/data/licenses.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(',')).map(a=>[a[1],a[2],+a[3],a[0],a[4],a[5]]);
const f=__dirname+'/licenses.js';fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/(\/\/ DATA START\n)[\s\S]*?(\s*\/\/ DATA END)/,(_,a,b)=>a+'  // [reactor, state, MW, date the license ends, renewal status, month the planned filing window opens]\n  const FLEET = [\n'+r.map(x=>'    '+JSON.stringify(x)).join(',\n')+'];'+b));console.log(r.length,'licenses');
