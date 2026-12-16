'use strict';
const moves={
 march:['March in place','Stand tall and take small alternating steps. Let your arms swing naturally. Keep a sturdy chair close for support.'],
 squat:['Mini squats','Stand behind a sturdy chair and hold the back. Send your hips back a little, bending both knees in line with your toes. Press through your feet to rise.'],
 press:['Wall push-ups','Face a wall about an arm’s length away. Place palms at chest height. Keep a straight line from head to heels as you bend your elbows close to your sides. Press back slowly.'],
 calf:['Calf raises','Rest both hands on the chair back. Rise onto the balls of your feet, then lower your heels slowly. Keep your ankles steady.'],
 side:['Side leg lifts','Hold the chair for balance. Lift one leg a short way out to the side with toes forward. Keep your hips level. Lower and switch sides.'],
 up:['Sit to stand','Sit near the front of a sturdy chair with feet flat and hip-width apart. Lean forward slightly and stand. Slowly sit back down. Use your hands for support as needed.'],
 seat:['Seated march','Sit tall with both feet flat. Hold the sides of the seat. Lift one bent knee a little, lower your foot slowly, then alternate.'],
 reach:['Seated arm raises','Sit upright with feet planted and arms by your sides, palms forward. Slowly lift both arms out to the sides as far as comfortable. Lower gently.'],
 ankle:['Ankle flexes','Sit tall holding the chair. Extend one leg slightly off the floor. Point the toes, then draw them back toward you. Alternate legs.'],
 shoulders:['Shoulder rolls','Sit upright with your arms relaxed. Slowly roll your shoulders up, back and down. Keep your neck long and breathe easily.'],
 back:['Standing leg extensions','Hold the chair and stand tall. Move a straight leg a little behind you without arching your back. Bring it in slowly, then switch.'],
 lift:['Knee lifts','Stand tall and bring one knee toward your opposite hand, only as high as feels steady. Lower it and change sides. Use a chair for balance as needed.']
};

// Each exercise has a short name, coaching cue and, where relevant, an easier option.
Object.assign(moves,{
 walk:['Easy walk','Walk around the room or march in place. Let your arms swing and keep each step comfortable.'],
 slow:['Slow walk','Take shorter steps and slow down gradually. Relax your hands, drop your shoulders and breathe comfortably.'],
 taps:['Side steps','Step to the side and tap the other foot beside it. Repeat the other way. Stay tall and keep one foot down throughout.'],
 loosen:['Standing shoulder rolls','Stand comfortably. Gently roll both shoulders up, back and down, then reverse. Keep your neck relaxed.'],
 open:['Chest opener','Bend your elbows at your sides. Draw your shoulder blades together gently as you open your arms. Return slowly without arching your back.'],
 hinge:['Hip hinge','Keep a soft bend in your knees. Send your hips back and tip forward a little with a long spine. Squeeze your glutes to stand tall.'],
 plank:['Wall plank','Hands on the wall at chest height, step back slightly. Keep your body in a straight line. Breathe normally. Step closer or take breaks as needed.'],
 brace:['Seated core hold','Sit tall near the front of your chair with feet flat. Gently tighten your middle as you breathe out. Release and repeat without holding your breath.'],
 extend:['Seated knee extensions','Sit tall, holding the seat for support. Slowly straighten one knee as far as comfortable. Lower your foot with control and alternate.'],
 jab:['Single jabs','From a comfortable staggered stance, reach with your front glove and return it to guard. Keep your shoulders loose and your elbow soft.'],
 oneTwo:['Jab, cross','Use your familiar one-two at an easy pace. Return both hands to guard and pause after each pair. Keep elbows soft.'],
 double:['Double jab, cross','Two light lead-hand taps, then a relaxed rear-hand straight. Return to your stance before repeating.'],
 knee:['Alternating knee lifts','Hands up, lift one knee a comfortable distance. Put your foot down gently before switching sides. Lower the lift or march if needed.'],
 kick:['Low front kicks','In open space, lift one knee and extend your foot low without locking the knee. Bend it again and set your foot down. Alternate sides.'],
 twoKnee:['One-two, knee lift','In open space, shadowbox a light one-two. Pause, lift one knee, then reset. Alternate knees each time.'],
 twoKick:['One-two, low kick','Shadowbox a slow one-two, settle your feet, then add a low front kick in the air. Keep the knee soft. Switch kicking legs each time.'],
 four:['Four straight punches','Repeat two light one-twos. Let your hands return to guard, then take a breath. Keep the rhythm smooth and controlled.'],
 boxstep:['Step and guard','Keep your hands up. Step a little to the side and bring the other foot along without crossing. Return the same way. No bouncing.'],
 setup:['Get ready for the bag','Take a drink, clear space and put on your gloves. Use your usual protective gear. Pause here if you need longer.'],
 rest:['Rest','Catch your breath. Walk slowly if comfortable, or take a longer pause.']
});
const substitutions={kick:'knee',twoKick:'twoKnee'};
const easyMoves={up:'extend',squat:'up',press:'plank',calf:'ankle',side:'seat',back:'seat',lift:'march',hinge:'brace',plank:'brace',extend:'ankle',seat:'ankle',kick:'knee',twoKick:'twoKnee',twoKnee:'oneTwo',knee:'march',boxstep:'walk',double:'jab',four:'oneTwo',oneTwo:'jab',jab:'boxstep',taps:'walk',march:'walk',loosen:'walk',open:'loosen'};
const punchMoves=['jab','oneTwo','double','four'];
const groupNames=['All','Calisthenics','Kickboxing','Mixed'];
const strength='Calisthenics', boxing='Kickboxing', mixed='Mixed';
const basics=['up','press','side','calf','brace'];
const circuit=['up','press','hinge','open','side','plank','calf'];
const rhythm=[
 ['jab','oneTwo','jab','oneTwo'],
 ['oneTwo','double','jab','four'],
 ['boxstep','knee','kick','twoKnee'],
 ['double','oneTwo','four','oneTwo'],
 ['knee','twoKnee','kick','twoKick'],
 ['oneTwo','four','double','jab'],
 ['boxstep','twoKnee','twoKick','kick'],
 ['jab','double','four','oneTwo']
];
const shadow=[
 ['boxstep','jab','oneTwo','knee'],['knee','kick','knee','twoKnee'],
 ['oneTwo','twoKnee','twoKick','boxstep'],['boxstep','kick','twoKick','twoKnee']
];
const routines=[
 {name:'First steps',group:strength,level:'First session',equipment:'Chair and wall',seq:basics,sets:1,work:20,focus:'Learn five supported moves. Try a few slow reps, then use the rest of the interval to recover.',art:'up'},
 {name:'Shadow flow',group:boxing,level:'Foundation',equipment:'Open space',combos:shadow,rounds:4,round:90,rest:30,focus:'Pair familiar punches with low, controlled kicks in the air. Lift a knee instead whenever you like.',art:'twoKick'},
 {name:'Chair & wall strength',group:strength,level:'Beginner',equipment:'Chair and wall',seq:basics,sets:2,work:25,focus:'Repeat the basics twice. Move slowly on the way down and rest between exercises.',art:'press'},
 {name:'Bag & footwork',group:boxing,level:'Practice',equipment:'Bag and gloves',bag:true,combos:rhythm,rounds:4,round:120,rest:60,focus:'Alternate light glove work on the bag with grounded steps and low kicks in open space.',art:'oneTwo'},
 {name:'Core & posture',group:strength,level:'Beginner',equipment:'Chair and wall',seq:['brace','seat','open','press','plank','extend'],sets:2,work:25,focus:'Build up to short wall holds and practice keeping your torso steady while your legs move.',art:'plank'},
 {name:'Kickboxing rhythm',group:boxing,level:'Practice',equipment:'Open space',combos:[shadow[1],shadow[2],rhythm[4],shadow[0],shadow[3],rhythm[6]],rounds:6,round:90,rest:60,focus:'Rehearse knee lifts, front kicks and punch combinations with a steady, jump-free step.',art:'kick'},
 {name:'Legs & glutes',group:strength,level:'Beginner',equipment:'Chair',seq:['up','back','squat','calf','side','hinge','extend'],sets:2,work:30,focus:'Practice standing up, bending at the hips and balancing with a steady chair nearby.',art:'squat'},
 {name:'Bag combinations',group:boxing,level:'Experienced boxing',equipment:'Bag and gloves',bag:true,combos:[rhythm[1],rhythm[3],rhythm[2],rhythm[5],rhythm[4],rhythm[7]],rounds:6,round:120,rest:60,focus:'Practice double jabs and four-count patterns. Step away for the knee and kick rounds.',art:'double'},
 {name:'Full body foundations',group:strength,level:'Build up',equipment:'Chair and wall',seq:circuit,sets:3,work:30,focus:'Combine supported leg work, wall presses and core holds. Begin with fewer sets if you like.',art:'hinge'},
 {name:'Strength & rhythm',group:mixed,level:'Build up',equipment:'Chair, wall, bag and gloves',seq:circuit,sets:2,work:30,bag:true,setup:180,combos:rhythm,rounds:6,round:120,rest:60,focus:'Combine strength circuits with a gear break and kickboxing rounds. Build up with the shorter sessions first.',art:'twoKnee'},
 {name:'Strength & stamina',group:mixed,level:'Long session',equipment:'Chair, wall, bag and gloves',seq:[...circuit,'seat'],sets:3,work:30,bag:true,setup:120,combos:rhythm,rounds:8,round:120,rest:60,focus:'A longer option once shorter routines feel comfortable. Take extra breaks or go straight to the cool-down whenever needed.',art:'four'}
];
const quick=[
 ['Full body strength',2,['march','up','press','side','calf','squat'],'Chair and wall'],
 ['Seated reset',1,['shoulders','seat','ankle','reach','seat'],'Chair'],
 ['Standing circuit',1,['march','calf','squat','side','back','lift'],'Chair'],
 ['Legs & balance',2,['march','up','calf','side','back'],'Chair'],
 ['Wall push-up practice',1,['march','press','march','press','march','press'],'Wall']
];
for(const [name,sets,seq,equipment] of quick)routines.push({name,sets,seq,equipment,group:strength,level:'Quick routine',quick:true,work:40,art:seq[1],focus:'A short standalone circuit. Warm up beforehand and allow time to cool down afterward.'});
const warm=['walk','loosen','taps','open','march'],cool=['walk','slow','slow','loosen','open'];
const totalSeconds=steps=>steps.reduce((n,s)=>n+s.length,0);
function plan(w,opts={}){
 const steps=[],useBag=w.bag&&!opts.air;
 const push=(move,length,phase,label,bag=false)=>steps.push({move,length,phase,label,bag});
 if(!w.quick)warm.forEach((id,j)=>push(id,60,'Warm-up',`${j+1} of 5`));
 if(w.seq){
  const work=opts.work||w.work,sets=opts.sets||w.sets;
  for(let r=1;r<=sets;r++)w.seq.forEach((id,j)=>{
   const label=`Set ${r}/${sets} · ${j+1}/${w.seq.length}`;
   push(id,work,'Strength',label);
   push('rest',60-work,'Recovery',label);
  });
 }
 if(w.setup)push(useBag?'setup':'walk',w.setup,'Transition',useBag?'Gear break':'Easy walk');
 if(w.combos){
  const rounds=opts.rounds||w.rounds,round=opts.round||w.round,rest=opts.rest||w.rest;
  for(let r=0;r<rounds;r++){
   const row=w.combos[r%w.combos.length],label=`Round ${r+1}/${rounds}`;
   const bag=useBag&&row.every(id=>punchMoves.includes(id));
   for(let j=0;j<round/30;j++){
    const id=row[j],move=opts.knees&&substitutions[id]||id;
    push(move,30,bag?'Bag':'Shadow',label,bag)
   }
   push('rest',rest,'Recovery',label)
  }
 }
 if(!w.quick)cool.forEach((id,j)=>push(id,60,'Cool-down',`${j+1} of 5`));
 return steps
}


// Side view. Each combo loops through controlled extensions and a return to guard.
function boxingDemo(move,t,bag){
 const seq={jab:'L.',oneTwo:'LR.',double:'LLR.',four:'LRLR.',kick:'kl',knee:'nh',twoKnee:'LRn.LRh.',twoKick:'LRk.LRl.',boxstep:'..'}[move];
 const index=(t%1)*seq.length,part=seq[Math.floor(index)],f=index%1;
 const pulse=x=>Math.sin(Math.PI*Math.min(1,Math.max(0,x)))**2;
 const p=pulse(f),kicking='klnh'.includes(part),kick='kl'.includes(part),
 raised=kicking?Math.min(1,Math.min(f,1-f)*3.5):0,legUp=raised*raised*(3-2*raised);
 const step=move==='boxstep'?Math.sin(2*Math.PI*t):0;
 const off=([x,y],dx,dy)=>[x+dx,y+dy],dot=([x,y],r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
 line=(a,b,c,w)=>`<path d="M${a}L${b}" stroke="${c}" stroke-linecap="round" stroke-width="${w}"/>`;
 function mid(a,b,len,sign){
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(.1,Math.hypot(dx,dy)),v=sign*Math.sqrt(Math.max(0,len*len-d*d/4))/d;
  return [(a[0]+b[0])/2+dy*v,(a[1]+b[1])/2-dx*v]
 }
 const torso='#8452ce',hair='#352041',brown='#af583d',hip=[(bag?96:110)+step*12,104],top=off(hip,3-5*legUp,-44),head=off(top,3,-17);
 let scene=`<ellipse cx="120" cy="178" rx="87" ry="5" fill="#e7d9ef"/>`;
 if(bag)scene+=`<path d="M175 6l-13 25m13-25 13 25" stroke="#4d3259" stroke-width="3"/><rect x="158" y="25" width="34" height="119" rx="11" fill="#4a305f"/><rect x="158" y="47" width="34" height="12" fill="#fe9269"/><rect x="158" y="114" width="34" height="6" fill="#fe9269"/>`;
 let legs=[],arms=[];
 for(let j=0;j<2;j++){
  const near=j===1,s=near?1:-1,base=off(hip,s*4,0),lift=kicking&&(near?'kn':'lh').includes(part)?legUp:0;
  let foot=off(base,s*19+s*Math.abs(step)*5,64-Math.max(0,step*s)*5),knee=mid(base,foot,34,1);
  if(lift){
   const thigh=Math.atan2(knee[0]-base[0],knee[1]-base[1])*(1-lift)+1.56*lift;
   knee=off(base,34*Math.sin(thigh),34*Math.cos(thigh));
   const shin=(near?-.03:-.64)*(1-lift)+(kick?1.14*pulse((f-.25)*2):0);
   foot=off(knee,34*Math.sin(shin),34*Math.cos(shin));
  }
  const color=near?'#58346d':'#39264d';
  legs.push(line(base,knee,color,15)+line(knee,foot,color,11)+line(foot,off(foot,9,4-8*lift),'#e55c42',8)+line(off(foot,0,4),off(foot,10,7-8*lift),'#ffaf76',3));
  const ext=(near?'L':'R')===part?p:0,shoulder=off(top,s*4+ext*(near?5:13),0),hand=off(shoulder,14+3*s+(31-3*s)*ext,-10+3*s+ext*4);
  const elbow=mid(shoulder,hand,23,-1),skin=near?'#c56645':'#97452e';
  arms.push(line(shoulder,elbow,skin,10)+line(elbow,hand,skin,8)+line(hand,off(hand,-2,4),'#8e243f',13)+dot(hand,9,near?'#fc674d':'#cf3e3c')+dot(off(hand,2,-3),3,'#ff9979'));
 }
 scene+=legs[0]+arms[0]+line(hip,top,torso,24)+line(hip,off(hip,0,-4),'#52356b',23)+legs[1]+line(top,head,brown,9)+dot(head,12,hair)+dot(off(head,-9,-9),7,hair)+dot(off(head,4,3),9,brown)+dot(off(head,10,2),1.2,hair)+dot(off(head,12,5),1.8,brown)+arms[1];
 return `<svg viewBox="0 0 240 196" aria-hidden="true">${scene}</svg>`
}
const demoSpeed={jab:3,oneTwo:4,double:5,four:6,kick:5,knee:4,twoKnee:10,twoKick:11,boxstep:4,slow:3,walk:2.5};

// A side or front view with paired joints. A fixed-length two-segment chain keeps feet and hands planted.
function demo(move,t=.35,bag=false){
 if(['knee','kick','twoKick','twoKnee','boxstep',...punchMoves].includes(move))return boxingDemo(move,t,bag);
 if(['walk','slow','rest','setup'].includes(move))move='march';
 const hold=move==='plank',extend=move==='extend';
 if(hold){move='press';t=.09}
 if(extend)move='ankle';
 if(move==='brace'){move='seat';t=0}
 let pi=Math.PI,S=Math.sin,C=Math.cos;
 let wave=S(t*2*pi),a=(1-C(t*2*pi))/2,b=Math.abs(wave);
 const skin='#b85e3e',shade='#91402f',plum='#362044',leg='#4c3572',front='#62469b',tee='#ff7653',rail='#8b75b8';
 const line=(p,q,c,w)=>`<path d="M${p} L${q}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const dot=(p,r,c)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`;
 const off=([x,y],dx,dy)=>[x+dx,y+dy];
 function joint(p,q,l,sign=1){
  const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||.1,f=sign*Math.sqrt(Math.max(0,l*l-d*d/4))/d;
  return [(p[0]+q[0])/2+dy*f,(p[1]+q[1])/2-dx*f]
 }
 function chair(x,y,dir){
  return line([x,y],[x,174],rail,5)+line([x,y+39],[x+dir*38,y+39],rail,7)+line([x+dir*36,y+39],[x+dir*36,174],rail,5)
 }
 const seated=['seat','reach','ankle','shoulders'].includes(move),forward=['taps','loosen','open','side','reach','shoulders','seat','march','lift'].includes(move);
 let bg='',fg='',hip=[119,98],angle=0,head,shoulder,body='',legs=['',''],arms=['',''];
 if(seated){hip=[107,131];bg=chair(80,99,1);if(forward){hip=[120,131];bg=chair(99,99,1)+line([99,102],[139,102],rail,14)}}
 if(move==='hinge'){hip=[119-14*a,98+6*a];angle=.60*a}
 if(move==='up'){hip=[92+32*Math.sqrt(a),131-33*a];angle=.13*(1-a)+.32*S(pi*a);bg=chair(54,99,1)}
 if(move==='squat'){hip=[110-15*a,98+16*a];angle=.27*a}
 if(move==='calf'){hip=[110,98-9*a]}
 if(move==='back')hip=[110,98];
 if(['calf','back','squat'].includes(move))bg=chair(154,83,1);
 if(move==='side'){fg=chair(100,86,1)+line([100,86],[139,86],rail,5)+line([139,86],[139,173],rail,5)}
 if(move==='press'){
  angle=.12+.25*a;hip=[88+69*S(angle),167-69*C(angle)];bg=line([150,22],[150,175],rail,6)
 }
 shoulder=off(hip,44*S(angle),-44*C(angle)-(['loosen','shoulders'].includes(move)?5*a:0));
 head=off(shoulder,16*S(angle),-16*C(angle));
 for(let j=0;j<2;j++){
  let sign=j?1:-1,w=Math.max(0,sign*wave),root=off(hip,sign*(forward?8:2),0),foot=off(root,sign*(forward?5:0),69),knee,ankle,hand,elbow;
  const base=off(shoulder,sign*(forward?12:2),0);
  if(move==='press')foot=[88+sign*2,167];
  if(move==='up')foot=[124+sign*3,167];
  if(move==='squat')foot=[110+sign*3,167];
  if(move==='taps')foot=off(root,sign*(5+23*w),69-5*w*w);
  if(move==='back')foot=off(root,-28*w,69-6*w*w);
  if(move==='side')foot=off(root,sign*(4+28*w),69-8*w*w);
  if(seated){foot=[forward?120+sign*15:142,167];knee=[foot[0],132];if(move==='ankle'){foot=[142+31*w,167-(extend?26:20)*w];knee=[140,132]}if(move==='seat'){foot[1]-=13*w;knee[1]-=13*w}}
  if(move==='lift'||move==='march'){let h=move==='lift'?27:16;foot[1]-=h*w;knee=[root[0]+sign*4,132-h*w]}
  if(forward&&!knee)knee=off(root,(foot[0]-root[0])*.5,(foot[1]-root[1])*.5);
  knee=knee||joint(root,foot,34.5);
  let col=j?front:leg;
  const toe=off(foot,forward?sign*4:10,move==='calf'?5+8*a:move==='ankle'?4-9*w*a:5);
  legs[j]=line(root,knee,col,15)+line(knee,foot,col,11)+line(off(foot,0,3),toe,plum,8)+line(off(foot,0,2),off(toe,0,-1),'#ffad74',6);
  if(move==='press')hand=[145,66+sign*2];
  if(['squat','back','calf','side'].includes(move))hand=[move==='side'?119+sign*17:154,84];
  if(move==='open'){elbow=off(base,sign*6,21);hand=off(elbow,sign*(21*a-8),-16)}
  if(move==='hinge')hand=off(base,-6*a,43);
  if(move==='up')hand=off(base,41,13);
  if(move==='ankle')hand=[115,134];
  if(move==='seat')hand=[120+sign*21,134];
  if(['reach','shoulders','loosen','taps'].includes(move)){let r=move==='reach'?.1+2.4*a:.13+.12*S(2*pi*t);hand=off(base,sign*45*S(r),45*C(r))}
  if(move==='march'||move==='lift'){let v=Math.max(0,-sign*wave);hand=off(base,sign*(10-(move==='lift'?30:1)*v),43-31*v);elbow=off(base,sign*6,22)}
  elbow=elbow||joint(base,hand,23,move==='press'||move==='up'?-1:forward?sign:-1);
  let ac=j?skin:shade;
  arms[j]=line(base,elbow,ac,9)+line(elbow,hand,ac,7)+dot(hand,4.3,ac)
 }
 body=line(hip,shoulder,tee,23)+line(off(hip,0,-4),hip,front,23)+line(shoulder,head,skin,9)+dot(head,12,plum)+dot(off(head,forward?0:-8,-10),7,plum)+dot(off(head,forward?0:4,3),9.3,skin);
 if(forward)body+=dot(off(head,-4,3),1.05,plum)+dot(off(head,4,3),1.05,plum);
 else body+=dot(off(head,10,2),1.1,plum)+dot(off(head,12,5),1.85,skin);
 return `<svg viewBox="0 0 240 196" aria-hidden="true"><ellipse cx="120" cy="177" rx="81" ry="5" fill="#e2d7ff"/>${bg+legs[0]+(forward?'':arms[0])+body+legs[1]+fg+(forward?arms[0]:'')+arms[1]}</svg>`;
}

