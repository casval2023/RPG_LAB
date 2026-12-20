const assert=require('assert'),fs=require('fs'),els={},document={getElementById:id=>els[id]??={}},localStorage={getItem(){},setItem(){}}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
let hh=copy(g.team[0]);hh.j=0;hh.back=false;let initial=powerAtk(hh);hh.back=true;assert(Math.abs(powerAtk(hh)/initial-.65)<.0001);hh.back=false;hh.j=4;assert(powerAtk(hh)<initial)
let t=copy(g.team[0]);t.back=false;t.j=4;t.trait=4
let q1=fight([t],4,3,52);q1.u[0].cmd=2;let q2=copy(q1);q2.u[0].back=true;turn(q1);turn(q2);assert(q1.h===q2.h && q1.h<q1.max)
let x=copy(g);delete g.bag;g.team.forEach(h=>delete h.back);g.team[0].w=7;draw();assert(g.team[0].w===7&&g.team[2].back);g=x;draw()
for(tab=0;tab<4;tab++)draw()
tab=2;draw();test();console.log(data.length,data[0].length,data[1].length,report.slice(0,140))
conf[4]=7;custom=[1,1,3,3,3];test();assert(data[502][10]==jobs[0]);conf[4]=0;test();assert(report.includes('勝率差 0.0'))
tab=0;step(0,1);step(0,1);assert(g.fight);battle(false);if(g.fight)battle(true)
home();g.team.forEach(h=>{h.lv=50;heal(h)});skip(true);assert(g.clear);g=init();g.size=4;g.team.forEach(h=>h.h=0);start(4,true);assert(g.down);rescue();assert(!g.down)
for(let i=0;i<6;i++){idx=i;member()}
g=init();draw();let leader=g.team[0],oldLv=leader.lv;leader.xp=150;home();assert(leader.lv==3&&leader.xp==0)
let high=copy(team());high.forEach(h=>{h.lv=20;heal(h)})
for(let e of [3,4]){let b=fight(high,e,2,71);b.u.forEach(h=>h.cmd=3);turn(b);assert(b.mobs.length==1);if(e==3)assert.equal(b.moves,3);else{b.mobs[0].h=b.h=5;let start=b.moves;turn(b);assert.equal(b.moves-start,3)}}
let z=fight(high,1,1,42);assert(z.mobs.length>1);z.u.forEach(h=>h.cmd=3);z.u[2].cmd=2;z.u[2].tar=z.mobs.length-1;turn(z);assert(z.mobs.at(-1).h<z.mobs.at(-1).max)
let medic=fight(high,2,2,42);medic.u[0].h=0;medic.u[3].cmd=6;medic.u[3].tar=0;turn(medic);assert(medic.u[0].h>0)
let seedG=copy(g);g=init();g.team[0].lv=9;g.team[0].xp=65;draw();assert.equal(g.team[0].xp,365);g=seedG
console.log('V002 checks passed')
for(let i=0;i<3;i++){g=init();skip(true);console.log(g.last.end,g.f,g.history.length)}
`)
