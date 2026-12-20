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
for(let i=0;i<3;i++){g=init();skip(true);console.log(g.last.end,g.f,g.history.length)}
`)
