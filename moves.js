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
const routines=[
 {name:'Full body strength',rounds:2,seq:['march','up','press','side','calf','squat'],equipment:'Chair and wall',level:'Beginner'},
 {name:'Seated reset',rounds:1,seq:['shoulders','seat','ankle','reach','seat'],equipment:'Chair',level:'Gentle'},
 {name:'Standing circuit',rounds:1,seq:['march','calf','squat','side','back','lift'],equipment:'Chair',level:'Beginner'},
 {name:'Legs & balance',rounds:2,seq:['march','up','calf','side','back'],equipment:'Chair',level:'Beginner'},
 {name:'Wall push-up practice',rounds:1,seq:['march','press','march','press','march','press'],equipment:'Wall',level:'Beginner'}
];
// A side or front view with paired joints. A fixed-length two-segment chain keeps feet and hands planted.
function demo(move,t=.35){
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
 const seated=['seat','reach','ankle','shoulders'].includes(move),forward=['side','reach','shoulders','seat','march','lift'].includes(move);
 let bg='',fg='',hip=[119,98],angle=0,head,shoulder,body='',legs=['',''],arms=['',''];
 if(seated){hip=[107,131];bg=chair(80,99,1);if(forward){hip=[120,131];bg=chair(99,99,1)+line([99,102],[139,102],rail,14)}}
 if(move==='up'){hip=[92+32*Math.sqrt(a),131-33*a];angle=.13*(1-a)+.32*S(pi*a);bg=chair(54,99,1)}
 if(move==='squat'){hip=[110-15*a,98+16*a];angle=.27*a}
 if(move==='calf'){hip=[110,98-9*a]}
 if(move==='back')hip=[110,98];
 if(['calf','back','squat'].includes(move))bg=chair(154,83,1);
 if(move==='side'){fg=chair(100,86,1)+line([100,86],[139,86],rail,5)+line([139,86],[139,173],rail,5)}
 if(move==='press'){
  angle=.12+.25*a;hip=[88+69*S(angle),167-69*C(angle)];bg=line([150,22],[150,175],rail,6)
 }
 shoulder=off(hip,44*S(angle),-44*C(angle)-(move==='shoulders'?5*a:0));
 head=off(shoulder,16*S(angle),-16*C(angle));
 for(let j=0;j<2;j++){
  let sign=j?1:-1,w=Math.max(0,sign*wave),root=off(hip,sign*(forward?8:2),0),foot=off(root,sign*(forward?5:0),69),knee,ankle,hand,elbow;
  const base=off(shoulder,sign*(forward?12:2),0);
  if(move==='press')foot=[88+sign*2,167];
  if(move==='up')foot=[124+sign*3,167];
  if(move==='squat')foot=[110+sign*3,167];
  if(move==='back')foot=off(root,-28*w,69-6*w*w);
  if(move==='side')foot=off(root,sign*(4+28*w),69-8*w*w);
  if(seated){foot=[forward?120+sign*15:142,167];knee=[foot[0],132];if(move==='ankle'){foot=[142+31*w,167-20*w];knee=[140,132]}if(move==='seat'){foot[1]-=13*w;knee[1]-=13*w}}
  if(move==='lift'||move==='march'){let h=move==='lift'?27:16;foot[1]-=h*w;knee=[root[0]+sign*4,132-h*w]}
  if(forward&&!knee)knee=off(root,(foot[0]-root[0])*.5,(foot[1]-root[1])*.5);
  knee=knee||joint(root,foot,34.5);
  let col=j?front:leg;
  const toe=off(foot,forward?sign*4:10,move==='calf'?5+8*a:move==='ankle'?4-9*w*a:5);
  legs[j]=line(root,knee,col,15)+line(knee,foot,col,11)+line(off(foot,0,3),toe,plum,8)+line(off(foot,0,2),off(toe,0,-1),'#ffad74',6);
  if(move==='press')hand=[145,66+sign*2];
  if(['squat','back','calf','side'].includes(move))hand=[move==='side'?119+sign*17:154,84];
  if(move==='up')hand=off(base,41,13);
  if(move==='ankle')hand=[115,134];
  if(move==='seat')hand=[120+sign*21,134];
  if(move==='reach'||move==='shoulders'){let r=move==='reach'?.1+2.4*a:.13+.12*S(2*pi*t);hand=off(base,sign*45*S(r),45*C(r))}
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

