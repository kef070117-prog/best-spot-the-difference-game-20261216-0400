import { WIDTH, HEIGHT } from './config.js';

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, WIDTH, HEIGHT);
}
function sun(ctx, x, y, r, color, glow) {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2);
  g.addColorStop(0, color); g.addColorStop(1, glow);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function cloud(ctx, x, y, s, c) {
  ctx.fillStyle = c;
  [[0,0,26],[28,-8,22],[56,0,24],[22,10,20]].forEach(p => { ctx.beginPath(); ctx.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,Math.PI*2); ctx.fill(); });
}
function ground(ctx, y, h, color) { ctx.fillStyle = color; ctx.fillRect(0, y, WIDTH, h); }
function hill(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x-w/2,y); ctx.quadraticCurveTo(x,y-h,x+w/2,y); ctx.fill(); }
function text(ctx, str, x, y, size, color, align='center') { ctx.fillStyle = color; ctx.font = `700 ${size}px Trebuchet MS, Arial, sans-serif`; ctx.textAlign = align; ctx.fillText(str,x,y); }
function signBoard(ctx, x, y, w, h, pole, board, textColor, label, stripeColor=null) {
  ctx.fillStyle = pole; ctx.fillRect(x-6, y, 12, 120);
  ctx.fillStyle = board; roundRect(ctx, x-w/2, y-h/2, w, h, 10); ctx.fill();
  ctx.strokeStyle = '#00000022'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, label, x, y+10, 24, textColor);
  if (stripeColor) { ctx.fillStyle = stripeColor; ctx.fillRect(x-w/2+10, y+h/2-16, w-20, 8); }
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
}
function awning(ctx, x, y, w, h, c1, c2) {
  for (let i=0;i<6;i++){ ctx.fillStyle = i%2===0?c1:c2; ctx.fillRect(x+i*w/6, y, w/6+1, h); }
  ctx.fillStyle = '#00000018'; ctx.fillRect(x,y+h-6,w,6);
}
function windowPane(ctx, x, y, w, h, frame, lit) {
  ctx.fillStyle = frame; ctx.fillRect(x,y,w,h);
  ctx.fillStyle = lit; ctx.fillRect(x+5,y+5,w-10,h-10);
  ctx.fillStyle = frame; ctx.fillRect(x+w/2-2,y+4,4,h-8); ctx.fillRect(x+4,y+h/2-2,w-8,4);
}

function drawMarket(ctx, diff, found) {
  const isRight = diff;
  sky(ctx, '#9fd7f4', '#eaf8ff');
  sun(ctx, 92, 86, 34, '#ffd86a', 'rgba(255,216,106,0.0)');
  cloud(ctx, 360, 70, 1, '#ffffffdd'); cloud(ctx, 520, 105, 0.8, '#ffffffcc');
  hill(ctx, 120, 260, 320, 120, '#8ecf9a'); hill(ctx, 420, 260, 420, 150, '#76bf86');
  ground(ctx, 260, 220, '#d8c49a');
  ctx.fillStyle = '#c8b287'; ctx.fillRect(0, 360, WIDTH, 120);
  // stalls
  ctx.fillStyle = '#8a5a3a'; ctx.fillRect(60, 170, 220, 120); ctx.fillRect(360, 160, 220, 130);
  ctx.fillStyle = '#f6e7c8'; ctx.fillRect(72, 182, 196, 96); ctx.fillRect(372, 172, 196, 106);
  awning(ctx, 48, 140, 244, 38, '#e86f5f', '#fff2d8');
  awning(ctx, 348, 130, 244, 38, '#4fa88b', '#f4fff8');
  // crates and goods
  ctx.fillStyle = '#b07a52'; ctx.fillRect(90, 300, 90, 58); ctx.fillRect(180, 308, 74, 50); ctx.fillRect(430, 300, 92, 60);
  ctx.strokeStyle = '#8c5a3b'; ctx.lineWidth = 3; ctx.strokeRect(90,300,90,58); ctx.strokeRect(180,308,74,50); ctx.strokeRect(430,300,92,60);
  // fruits
  for(let i=0;i<5;i++){ ctx.fillStyle = '#f05a4a'; ctx.beginPath(); ctx.arc(112+i*16, 292-i%2*8, 12,0,Math.PI*2); ctx.fill(); }
  for(let i=0;i<4;i++){ ctx.fillStyle = '#f7c948'; ctx.beginPath(); ctx.ellipse(452+i*16, 292+(i%2)*6, 16,9,-0.5,0,Math.PI*2); ctx.fill(); }
  // banana basket
  ctx.fillStyle = '#c79257'; roundRect(ctx, 255, 330, 80, 50, 10); ctx.fill();
  ctx.fillStyle = '#f5d76e';
  const bananas = (isRight && !found.has('banana')) ? 2 : 3;
  for(let i=0;i<bananas;i++){ ctx.beginPath(); ctx.ellipse(278+i*16, 342+(i===1?4:0), 22,8,-0.4,0,Math.PI*2); ctx.fill(); }
  // apple difference
  ctx.fillStyle = (isRight && !found.has('apple')) ? '#7fcb6a' : '#e35b4f';
  ctx.beginPath(); ctx.arc(163, 332, 16, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#6a8d3a'; ctx.fillRect(161,314,4,10);
  // sign
  signBoard(ctx, 507, 214, 110, 68, '#7a5a42', '#fff6dc', '#d65f4b', 'FISH', (isRight && !found.has('sign')) ? null : '#5ca0d8');
  // bird on awning
  if (!(isRight && !found.has('bird'))) {
    ctx.fillStyle = '#445a78';
    ctx.beginPath(); ctx.ellipse(456,118,18,10,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(438,118); ctx.lineTo(418,108); ctx.lineTo(440,126); ctx.fill();
    ctx.beginPath(); ctx.moveTo(472,116); ctx.lineTo(492,108); ctx.lineTo(488,126); ctx.fill();
    ctx.fillStyle = '#f4d35e'; ctx.beginPath(); ctx.arc(468,114,3,0,Math.PI*2); ctx.fill();
  }
  // flower pot
  ctx.fillStyle = '#b4764f'; ctx.beginPath(); ctx.moveTo(62,420); ctx.lineTo(110,420); ctx.lineTo(100,452); ctx.lineTo(72,452); ctx.closePath(); ctx.fill();
  const pot = (isRight && !found.has('flower')) ? '#6aa7d8' : '#d96a63';
  ctx.fillStyle = pot; ctx.fillRect(66,405,40,16);
  for(let a=0;a<6;a++){ const ang=a*Math.PI/3; ctx.fillStyle = a%2? '#ffd36d':'#fff0a8'; ctx.beginPath(); ctx.arc(86+Math.cos(ang)*12, 392+Math.sin(ang)*12,7,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle = '#7a5b3a'; ctx.beginPath(); ctx.arc(86,392,6,0,Math.PI*2); ctx.fill();
  // foreground person shadow / bag
  ctx.fillStyle = '#00000012'; ctx.beginPath(); ctx.ellipse(560,430,60,16,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = '#6a5647'; roundRect(ctx, 540, 360, 46, 56, 8); ctx.fill();
  ctx.strokeStyle = '#5a473a'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(563,360,14,Math.PI,0); ctx.stroke();
  labelScene(ctx, 'SUNNY MARKET');
}
function drawHarbor(ctx, diff, found) {
  const isRight = diff;
  sky(ctx, '#243a66', '#f1a86a');
  sun(ctx, 520, 88, 26, '#ffcf8a', 'rgba(255,160,90,0.0)');
  // stars
  ctx.fillStyle = '#fff7cc';
  [[80,60],[140,95],[230,50],[300,82],[610,120]].forEach((p,i)=>{ ctx.globalAlpha = (isRight && i===2)?0.2:0.8; ctx.fillRect(p[0],p[1],3,3); });
  ctx.globalAlpha = 1;
  // moon
  const moonR = (isRight && !found.has('moon')) ? 12 : 20;
  ctx.fillStyle = '#fff0bf'; ctx.beginPath(); ctx.arc(558,72,moonR,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = '#2f446d'; ctx.beginPath(); ctx.arc(566,66,moonR*0.8,0,Math.PI*2); ctx.fill();
  hill(ctx, 110, 280, 360, 150, '#2f5570'); hill(ctx, 420, 290, 500, 170, '#24465f');
  ground(ctx, 280, 200, '#4b6b86');
  // water
  const wg = ctx.createLinearGradient(0,300,0,480); wg.addColorStop(0,'#4f86aa'); wg.addColorStop(1,'#2c5f83');
  ctx.fillStyle = wg; ctx.fillRect(0,300,WIDTH,180);
  ctx.strokeStyle = '#a9d7ef66'; ctx.lineWidth = 2;
  for(let y=330;y<470;y+=18){ ctx.beginPath(); for(let x=0;x<=WIDTH;x+=20){ ctx.lineTo(x,y+Math.sin((x+y)*0.05)*4); } ctx.stroke(); }
  // lighthouse
  ctx.fillStyle = '#e8edf2'; ctx.fillRect(438,120,56,170);
  ctx.fillStyle = '#d45d57'; ctx.fillRect(438,150,56,24); ctx.fillRect(438,198,56,24); ctx.fillRect(438,246,56,24);
  ctx.fillStyle = '#3b4657'; ctx.fillRect(430,96,72,28); roundRect(ctx,430,72,72,28,8); ctx.fill();
  const lit = (isRight && !found.has('window')) ? '#6f7b8f' : '#ffe88a';
  windowPane(ctx, 454, 170, 24, 24, '#7b5f57', lit);
  // dock
  ctx.fillStyle = '#8a6448'; ctx.fillRect(0,390,420,24); ctx.fillRect(0,414,420,66);
  for(let x=20;x<420;x+=48){ ctx.fillStyle='#7a563e'; ctx.fillRect(x,390,10,90); }
  // boat
  ctx.fillStyle = '#7b4d3f'; ctx.beginPath(); ctx.moveTo(70,320); ctx.lineTo(280,320); ctx.lineTo(250,360); ctx.lineTo(100,360); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8c39b'; ctx.fillRect(150,250,8,70); ctx.fillRect(190,270,8,50);
  ctx.fillStyle = '#f2efe6'; ctx.beginPath(); ctx.moveTo(158,255); ctx.lineTo(158,315); ctx.lineTo(225,315); ctx.closePath(); ctx.fill();
  const flag = (isRight && !found.has('flag')) ? '#67c18d' : '#e86a5a';
  ctx.fillStyle = flag; ctx.beginPath(); ctx.moveTo(158,252); ctx.lineTo(190,264); ctx.lineTo(158,278); ctx.closePath(); ctx.fill();
  // crate
  ctx.fillStyle = '#c8925d'; ctx.fillRect(92,360,74,60);
  ctx.strokeStyle = '#8d5f3d'; ctx.lineWidth=4; ctx.strokeRect(94,362,70,56);
  ctx.beginPath(); ctx.moveTo(94,362); ctx.lineTo(164,418); ctx.moveTo(164,362); ctx.lineTo(94,418); ctx.stroke();
  if (!(isRight && !found.has('crate'))) { text(ctx,'FISH',129,398,16,'#6e452b'); }
  // buoy
  ctx.fillStyle = '#e7ecef'; ctx.beginPath(); ctx.moveTo(300,392); ctx.lineTo(340,392); ctx.lineTo(332,332); ctx.lineTo(308,332); ctx.closePath(); ctx.fill();
  ctx.fillStyle = (isRight && !found.has('buoy')) ? '#4f8fd6' : '#e06a5e';
  ctx.fillRect(306,344,28,16); ctx.fillRect(302,372,36,12);
  ctx.fillStyle = '#33495f'; ctx.fillRect(314,318,12,14);
  ctx.strokeStyle = '#d9efff'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(320,410,22,0,Math.PI,true); ctx.stroke();
  labelScene(ctx, 'HARBOR DUSK');
}
function drawCafe(ctx, diff, found) {
  const isRight = diff;
  sky(ctx, '#1b2442', '#5c4a78');
  // stars / moon
  ctx.fillStyle = '#fff6c9';
  [[70,60],[120,110],[210,70],[560,60],[600,130],[500,95]].forEach(p=>{ctx.fillRect(p[0],p[1],3,3);});
  ctx.fillStyle='#ffe9a8'; ctx.beginPath(); ctx.arc(560,84,28,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#243052'; ctx.beginPath(); ctx.arc(572,76,24,0,Math.PI*2); ctx.fill();
  hill(ctx, 160, 300, 420, 170, '#31486f'); hill(ctx, 480, 310, 460, 190, '#2a3f63');
  ground(ctx, 300, 180, '#6a5a67');
  ctx.fillStyle='#56495a'; ctx.fillRect(0,390,WIDTH,90);
  // cafe building
  ctx.fillStyle='#6e4b3f'; ctx.fillRect(360,150,240,240);
  ctx.fillStyle='#f4e5c8'; ctx.fillRect(380,170,200,200);
  awning(ctx, 350, 132, 260, 42, '#c85f66', '#f6ead7');
  windowPane(ctx, 398, 190, 64, 64, '#7a5a4d', '#ffdca0');
  windowPane(ctx, 500, 190, 64, 64, '#7a5a4d', '#ffdca0');
  ctx.fillStyle='#8a5a46'; ctx.fillRect(452,272,56,98);
  ctx.fillStyle='#f0c96a'; ctx.beginPath(); ctx.arc(498,322,4,0,Math.PI*2); ctx.fill();
  // poster
  ctx.fillStyle='#f7efd8'; ctx.fillRect(92,150,86,120);
  ctx.strokeStyle='#8a6a58'; ctx.lineWidth=5; ctx.strokeRect(92,150,86,120);
  const posterAlt = (isRight && !found.has('poster'));
  ctx.fillStyle = posterAlt ? '#6aa5c9' : '#d96f5f';
  ctx.fillRect(102,165,66,40);
  ctx.fillStyle = posterAlt ? '#f4d66f' : '#7dbf8a';
  ctx.beginPath(); ctx.arc(135,232,20,0,Math.PI*2); ctx.fill();
  text(ctx,'CAFE',135,260,18,'#6d4a3e');
  // hanging lamp
  ctx.strokeStyle='#6a5848'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(496,96); ctx.lineTo(496,132); ctx.stroke();
  ctx.fillStyle = (isRight && !found.has('lamp')) ? '#8ad0ff' : '#ffcf6f';
  ctx.beginPath(); ctx.moveTo(470,132); ctx.lineTo(522,132); ctx.lineTo(510,170); ctx.lineTo(482,170); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(255,220,120,0.18)'; if(!(isRight && !found.has('lamp'))) { ctx.beginPath(); ctx.moveTo(482,170); ctx.lineTo(430,260); ctx.lineTo(562,260); ctx.lineTo(510,170); ctx.closePath(); ctx.fill(); }
  // clock
  ctx.fillStyle='#f8f1df'; ctx.beginPath(); ctx.arc(332,122,34,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#7a5b4b'; ctx.lineWidth=4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(332,122); ctx.lineTo(332,98); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(332,122); ctx.lineTo((isRight && !found.has('clock'))?352:348, (isRight && !found.has('clock'))?108:136); ctx.stroke();
  // table
  ctx.fillStyle='#8e664f'; ctx.fillRect(150,356,340,26); ctx.fillRect(190,382,20,70); ctx.fillRect(430,382,20,70);
  // cake
  ctx.fillStyle='#f2d8c6'; roundRect(ctx,268,314,86,42,8); ctx.fill();
  ctx.fillStyle='#e9a9a1'; ctx.fillRect(268,330,86,10);
  ctx.fillStyle='#fff3ea'; for(let i=0;i<7;i++){ ctx.beginPath(); ctx.arc(274+i*12,314,7,0,Math.PI,true); ctx.fill(); }
  const cherryX = (isRight && !found.has('cake')) ? 332 : 292;
  ctx.fillStyle='#d9485f'; ctx.beginPath(); ctx.arc(cherryX,304,8,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#6d8a46'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cherryX,296); ctx.lineTo(cherryX+5,286); ctx.stroke();
  // cup
  ctx.fillStyle='#eaf1f6'; roundRect(ctx,410,320,40,36,6); ctx.fill();
  ctx.strokeStyle='#eaf1f6'; ctx.lineWidth=4; ctx.beginPath();
  if (isRight && !found.has('cup')) { ctx.arc(410,338,10,Math.PI*0.5,Math.PI*1.5); } else { ctx.arc(450,338,10,Math.PI*1.5,Math.PI*0.5); }
  ctx.stroke();
  ctx.strokeStyle='#cfe3f2aa'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(422,312); ctx.quadraticCurveTo(428,304,422,296); ctx.stroke();
  // chair
  ctx.fillStyle='#6f523f'; ctx.fillRect(520,320,54,110); ctx.fillRect(510,360,74,16);
  labelScene(ctx, 'MOONLIT CAFE');
}

function labelScene(ctx, name) {
  ctx.fillStyle = 'rgba(255,250,240,0.82)';
  roundRect(ctx, 14, 14, 180, 34, 8); ctx.fill();
  ctx.strokeStyle = '#d6c7a8'; ctx.stroke();
  text(ctx, name, 104, 37, 15, '#6a5b46');
}

export function drawScene(ctx, levelId, side, foundSet) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  const diff = side === 'right';
  if (levelId === 'market') drawMarket(ctx, diff, foundSet);
  else if (levelId === 'harbor') drawHarbor(ctx, diff, foundSet);
  else drawCafe(ctx, diff, foundSet);
}
