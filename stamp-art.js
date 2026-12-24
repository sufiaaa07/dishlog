/* ============ Passport stamp art: one original illustration per country, city and cuisine ============
   Every stamp is drawn in the same 120 x 120 box, so shapes differ but sizes match.
   Scenes are drawn 120 wide and 70 tall, standing on y=70; the layout then places the scene and the name. */
const STAMPART=(()=>{
 const c={red:'#E4202F',pink:'#FF93B2',sky:'#7CC0DE',green:'#0B9779',orange:'#F58A4B',cream:'#FFE09A',lilac:'#CBB8FF',white:'#FCF3E8',violet:'#4F2DBE',brown:'#7A3A24',navy:'#24307A',teal:'#12688A'};
 const {red,pink,sky,green,orange,cream,lilac,white,violet,brown,navy,teal}=c;
 // ---- drawing helpers ----
 const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
 const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const O=(x,y,a,b,f,t=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${t?` transform="rotate(${t} ${x} ${y})"`:''}/>`;
 const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
 const L=(d,s,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const D=(x,y,w,h,f)=>P(`M${x} ${y+h}V${y+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0V${y+h}z`,f); // arched door or window
 const row=(n,x,step,fn)=>Array.from({length:n},(_,i)=>fn(x+i*step,i)).join('');
 const flip=s=>`<g transform="translate(120 0) scale(-1 1)">${s}</g>`,both=s=>s+flip(s);
 const star=(x,y,r,f=cream)=>P(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}z`,f);
 const cloud=(x,y,f=white,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${C(0,0,6,f)+C(8,-4,8,f)+C(17,0,6,f)+R(0,0,17,6,f)}</g>`;
 const palm=(x,y,h,leaf=green,s=1)=>L(`M${x} ${y}q${3*s} ${-h/2} 0 ${-h}`,brown,3.4*s)+[[-1,-.5],[-1,.25],[1,-.5],[1,.25],[.1,-1]].map(([a,b])=>P(`M${x} ${y-h}q${a*8*s} ${b*8*s-7*s} ${a*16*s} ${b*12*s+3*s}q${-a*8*s} ${-3*s} ${-a*16*s} ${-b*12*s-3*s}z`,leaf)).join('');
 const eyes=(x,y,gap,f=navy)=>C(x-gap,y,1.8,f)+C(x+gap,y,1.8,f);
 const steam=(x,y,f=white)=>row(3,x-9,9,(a,i)=>L(`M${a} ${y}q-4 -4 0 -8t0 -8`,f,2.4));

 // ---- shapes: outer edge, inner window, widest a name can be at the bottom and at the top ----
 const pt=(r,a)=>`${(60+r*Math.cos(a)).toFixed(1)} ${(60+r*Math.sin(a)).toFixed(1)}`;
 const poly=(n,r,off=0)=>'M'+Array.from({length:n},(_,i)=>pt(r,off+i*2*Math.PI/n)).join('L')+'z';
 const scal=(n,r)=>{const w=2*r*Math.sin(Math.PI/n)/2;return 'M'+pt(r,0)+Array.from({length:n},(_,i)=>`A${w.toFixed(2)} ${w.toFixed(2)} 0 0 1 ${pt(r,(i+1)*2*Math.PI/n)}`).join('')+'z'};
 const perf=()=>{const n=7,s=112/n,b=4.6,g=(s-2*b)/2;let d='M4 4';[[1,0],[0,1],[-1,0],[0,-1]].forEach(([x,y])=>{for(let i=0;i<n;i++)d+=`l${x*g} ${y*g}a${b} ${b} 0 0 0 ${x*2*b} ${y*2*b}l${x*g} ${y*g}`});return d+'z'};
 const circle=r=>`M${60-r} 60a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0z`;
 const box=(i,r)=>`M${i+r} ${i}H${120-i-r}a${r} ${r} 0 0 1 ${r} ${r}V${120-i-r}a${r} ${r} 0 0 1 ${-r} ${r}H${i+r}a${r} ${r} 0 0 1 ${-r} ${-r}V${i+r}a${r} ${r} 0 0 1 ${r} ${-r}z`;
 const arch=i=>`M${i} ${116-i+2}V58a${60-i} ${58-i+2} 0 0 1 ${120-2*i} 0V${118-i}z`;
 const tag=i=>`M${i+22} ${i}H${98-i}L${120-i} ${i+24}V${112-i}a6 6 0 0 1 -6 6H${i+6}a6 6 0 0 1 -6 -6V${i+24}z`;
 const shield=i=>`M${i} ${i+6}Q${i+28} ${i+6} 60 ${i}Q${92-i} ${i+6} ${120-i} ${i+6}V66Q${120-i} ${104-i} 60 ${120-i}Q${i} ${104-i} ${i} 66z`;
 const ticket=i=>`M${i+6} ${i}H${114-i}a6 6 0 0 1 6 6V50a10 10 0 0 0 0 20V${114-i}a6 6 0 0 1 -6 6H${i+6}a6 6 0 0 1 -6 -6V70a10 10 0 0 0 0 -20V${i+6}a6 6 0 0 1 6 -6z`;
 const SH={
  perf:{o:perf(),i:box(12,4),b:88,t:88},
  scallop:{o:scal(28,54),i:circle(49),b:64,t:62},
  round:{o:circle(57),i:circle(50),b:66,t:62},
  arch:{o:arch(3),i:arch(9),b:94,t:58},
  tag:{o:tag(3),i:tag(9),b:92,t:74,hole:1},
  box:{o:box(4,22),i:box(10,17),b:86,t:86},
  shield:{o:shield(3),i:shield(9),b:46,t:90},
  oct:{o:poly(8,61,Math.PI/8),i:poly(8,54,Math.PI/8),b:70,t:66},
  hex:{o:poly(6,60,Math.PI/2),i:poly(6,53,Math.PI/2),b:46,t:44},
  flower:{o:scal(10,45.5),i:circle(45),b:60,t:60},
  ticket:{o:ticket(4),i:box(14,4),b:86,t:86},
  burst:{o:'M'+Array.from({length:40},(_,i)=>pt(i%2?53:59,i*Math.PI/20)).join('L')+'z',i:circle(48),b:62,t:60}
 };

 // ---- scenes ----
 const taj=both(R(20,28,4,42,white)+P('M19 28q3 -8 6 0z',cream)+R(33,44,12,26,white)+P('M33 44q6 -13 12 0z',cream)+D(36,51,6,11,lilac))+R(43,38,34,32,white)+P('M46 38q-6 -16 14 -27q20 11 14 27z',cream)+L('M60 11V6',orange,2)+D(52,46,16,24,orange)+D(56,53,8,17,violet)+R(16,68,88,3,cream);
 const bus=R(41,4,38,66,red,5)+R(38,64,44,6,'#B5121F',2)+R(46,9,28,6,white,1.5)+R(46,19,28,41,sky,1)+L('M55.3 19V60M64.6 19V60M46 29H74M46 39.5H74M46 50H74',red,2.6)+L('M49 26l4 -4M67 47l4 -4',white,1.6)+C(76.5,42,1.4,cream);
 const burger=P('M30 33q0 -25 30 -25t30 25z',orange)+[[46,20],[56,14],[66,20],[76,24],[60,26]].map(([x,y])=>O(x,y,2.4,1.4,cream,20)).join('')+P('M27 33h66q2 7 -6 7q-5 0 -8 4q-5 -5 -10 0q-5 -5 -10 0q-5 -5 -10 0q-5 -5 -10 0q-4 -4 -8 -4q-6 0 -4 -7z',green)+R(29,44,62,9,brown,4.5)+P('M34 44h50l-12 8z',cream)+R(30,54,60,13,orange,6)+L('M60 8V-6',white,2)+P('M60 -7l15 4.500l-15 4.500z',red);
 const croissant=`<g transform="rotate(-14 60 40)">${P('M20 56Q16 18 60 14Q104 18 100 56Q92 60 88 50Q82 36 60 36Q38 36 32 50Q28 60 20 56z',orange)+L('M35 24q2 9 8 14M50 16q-1 10 2 20M70 16q1 10 -2 20M85 24q-2 9 -8 14M24 38q6 2 9 9M96 38q-6 2 -9 9',brown,2.6)+L('M41 21q4 -2 6 -2.500M57 17.500h6',cream,2.4)}</g>`+R(24,60,72,5,white,2.5)+R(38,65,44,3,pink,1.5);
 const pisa=`<g transform="rotate(7 60 70)">${row(5,0,0,(_,i)=>R(46,16+i*11,28,10,white,1)+row(4,48.5,6.2,x=>D(x,19+i*11,4.2,7,orange)))+R(43,25,34,2.4,cream)+R(43,36,34,2.4,cream)+R(43,47,34,2.4,cream)+R(43,58,34,2.4,cream)+R(50,6,20,10,white,1)+D(57.500,8.500,5,7.500,orange)+R(48,14,24,2.4,cream)+P('M50 6q10 -5 20 0z',red)}</g>`+both(P('M8 70q0 -26 7 -34q7 8 7 34z',green))+cloud(82,18);
 const paella=O(60,40,42,25,navy)+R(8,36,14,7,navy,3.500)+R(98,36,14,7,navy,3.500)+O(60,38,36,20,cream)+[[40,34],[58,27],[78,36],[56,46]].map(([x,y],i)=>L(`M${x-6} ${y+2}a6 6 0 1 1 7 5`,i%2?pink:orange,4.600)).join('')+[[68,30],[48,40],[70,47],[36,44]].map(([x,y])=>C(x,y,2.2,green)).join('')+[[66,38],[46,28],[84,42]].map(([x,y])=>L(`M${x} ${y}l6 -3`,red,3)).join('')+P('M28 30l12 -6l-2 10zM92 32l-10 -8l0 10z',white);
 const tram=L('M8 2H112M60 2l-8 12M60 2l8 12',navy,1.8)+R(27,14,66,48,cream,7)+R(27,42,66,14,orange)+R(33,20,16,18,sky,2)+R(52,20,16,18,sky,2)+R(71,20,16,18,sky,2)+L('M36 34l6 -9M55 34l6 -9M74 34l6 -9',white,2)+C(60,49,5,white)+C(36,49,2.6,white)+C(84,49,2.6,white)+R(33,60,54,5,navy,2)+C(43,66,4.500,navy)+C(77,66,4.500,navy);
 const beer=L('M76 26h9q8 0 8 9v12q0 9 -8 9h-9',white,6)+R(34,16,44,54,orange,5)+R(40,28,6,34,cream,3)+R(53,28,6,34,cream,3)+R(66,28,6,34,cream,3)+C(38,16,8,white)+C(50,11,10,white)+C(64,12,10,white)+C(75,17,7,white)+R(34,14,44,9,white)+R(38,20,7,14,white,3.500);
 const windmill=P('M46 70l5 -40h18l5 40z',white)+P('M49 30q11 -15 22 0z',red)+D(55,54,10,16,brown)+R(56,38,8,7,sky,1)+`<g transform="rotate(20 60 27)">${[0,90,180,270].map(a=>`<g transform="rotate(${a} 60 27)">${L('M60 27V-3',brown,2)+R(61,-2,8,21,cream)+L('M61 5h8M61 12h8M65 -2v21',orange,1.2)}</g>`).join('')+C(60,27,3,brown)}</g>`+[[16,red],[29,pink],[91,pink],[104,red]].map(([x,f])=>L(`M${x} 70V58`,green,2.4)+P(`M${x-5} 48l2.500 3l2.500 -4l2.500 4l2.500 -3v6q0 5 -5 5t-5 -5z`,f)).join('');
 const matter=P('M0 70L28 34L44 54L68 6Q74 4 78 14L88 36L100 28L120 58V70z',navy)+P('M54 34L68 6Q74 4 78 14L86 31L78 27L72 38L66 28L60 38z',white)+P('M19 46L28 34L36 44L30 42L27 48z',white)+P('M0 70Q30 52 60 62T120 56V70z',green)+R(18,52,16,12,brown)+P('M14 53l12 -10l12 10z',red)+R(23,56,5,8,cream);
 const santorini=R(12,40,34,30,white)+R(70,34,38,36,white)+R(36,32,40,38,'#F1E2D2')+P('M38 32q0 -20 18 -20t18 20z',teal)+L('M56 12V2M52 6h8',teal,2.2)+D(50,46,12,24,teal)+D(20,50,9,12,teal)+D(80,44,8,12,teal)+D(93,44,8,12,teal)+R(70,31,38,4,pink)+L('M76 31q8 -12 16 -5t16 -4',pink,6)+R(12,37,34,3,lilac);
 const balloon=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 26Q-18 12 -18 -2A18 18 0 0 1 18 -2Q18 12 0 26z',a)+P('M0 26Q-8 10 -8 -3Q-7 -20 0 -20Q7 -20 8 -3Q8 10 0 26z',b)+L('M-3 24l0 6M3 24l0 6',brown,1.2)+R(-4.500,29,9,7,brown,1.500)}</g>`;
 const cappa=balloon(56,24,1.15,red,cream)+balloon(94,18,.62,violet,pink)+balloon(22,20,.55,green,white)+P('M0 70V60l10 -14l9 14l10 -8l12 18zM76 70l11 -20l8 12l9 -14l16 18v4z',orange);
 const dallah=P('M44 28q-12 14 -10 28q1 14 26 14t26 -14q2 -14 -10 -28z',cream)+P('M48 28q2 -8 12 -8t12 8z',orange)+L('M60 20V10',orange,3)+C(60,9,3,orange)+P('M40 38Q26 36 16 16L30 22Q36 28 45 28z',cream)+L('M78 30q20 -4 18 14q-1 10 -12 14',orange,5)+R(43,27,34,4,brown,2)+L('M37 48q23 9 46 0',orange,2.6)+[48,60,72].map(x=>C(x,57,2,red)).join('');
 const pyramids=C(88,18,11,red)+P('M4 70L42 16L80 70z',orange)+P('M42 16L80 70H54z',brown)+P('M62 70L88 36L116 70z',cream)+P('M88 36L116 70H98z',orange)+L('M20 48h18M12 60h34M30 34h14',cream,1.600);
 const fuji=C(60,22,19,red)+P('M4 70Q34 58 48 26H72Q86 58 116 70z',navy)+P('M48 26H72Q76 36 80 42L72 38L66 46L60 38L53 46L48 38L40 42Q45 34 48 26z',white)+R(43,50,34,3.500,orange)+P('M38 43q22 5 44 0l-1.500 5h-41z',orange)+R(47,48,4,22,orange)+R(69,48,4,22,orange);
 const bibim=P('M20 32H100Q100 66 72 68H48Q20 66 20 32z',brown)+O(60,32,40,17,navy)+O(60,31,35,13.500,white)+P('M60 31L26 28Q34 18 50 18z',green)+P('M60 31L50 18Q62 16 74 19z',orange)+P('M60 31L74 19Q92 22 95 30z',violet)+P('M60 31L95 31Q90 42 74 44z',red)+P('M60 31L74 44Q58 46 46 43z',cream)+P('M60 31L46 43Q28 39 26 30z',pink)+O(60,31,12,7,white)+C(60,30,4.500,orange)+L('M82 12L112 -2M86 16L114 5',cream,2.6);
 const panda=C(33,16,10,navy)+C(87,16,10,navy)+O(60,40,37,32,white)+O(43,38,9,11,navy,25)+O(77,38,9,11,navy,-25)+C(45,37,3,white)+C(75,37,3,white)+O(60,49,5,3.500,navy)+L('M60 52v3M53 56q3.500 4 7 0q3.500 4 7 0',navy,2)+both(O(32,52,5,3,pink))+L('M94 70V24M94 46h.1',green,5)+P('M95 34q10 -10 16 -4q-6 8 -16 4zM93 28q-8 -10 -13 -6q3 8 13 6z',green);
 const elephant=both(P('M42 18Q14 8 12 34Q14 58 40 50z',lilac)+P('M40 24Q21 18 20 35Q22 50 39 45z',pink))+P('M36 30Q36 6 60 6T84 30Q84 48 72 52Q70 70 82 66Q82 74 70 73Q56 72 54 54Q36 50 36 30z','#A992F0')+eyes(60,33,13)+P('M44 14Q60 -2 76 14Q70 26 60 27Q50 26 44 14z',red)+star(60,14,6)+L('M56 56h10M57 62h9',violet,1.600)+both(P('M46 50q-4 10 -11 10q1 -7 5 -11z',white));
 const halong=P('M2 70V38q8 -24 20 -8q6 6 6 40zM88 70q0 -52 14 -46q18 2 16 46z',green)+P('M96 66q-1 -30 6 -34',green)+R(58,8,3,50,brown)+P('M56 10Q32 26 34 52H56z',red)+P('M63 16Q84 28 82 52H63z',orange)+L('M41 28h15M36 40h20M63 30h13M63 41h18',cream,1.800)+P('M28 56H90Q86 68 76 70H42Q32 68 28 56z',brown)+L('M6 70q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0',white,2.6);
 const tree=(x,h,w,f)=>P(`M${x-3} 70Q${x-1} ${70-h/2} ${x-w} ${70-h}H${x+w}Q${x+1} ${70-h/2} ${x+3} 70z`,f)+[-.66,-.33,0,.33,.66].map(k=>L(`M${x} ${84-h}L${x+k*w*1.300} ${69-h}`,cream,1.400)).join('')+O(x,69-h,w*1.15,3.500,f)+[-.8,0,.8].map(k=>C(x+k*w,66-h,2,cream)).join('');
 const supertrees=tree(60,58,20,violet)+tree(28,40,14,red)+tree(94,44,14,red)+both(O(14,70,16,9,green)+O(44,72,14,8,green))+L('M28 44Q60 58 94 42',cream,2);
 const petronas=both(P('M34 70V28L37 20L40 12L42.500 -2L45 12L48 20L51 28V70z',white)+row(6,0,0,(_,i)=>R(34,30+i*7,17,2.600,teal))+R(38,20,9,2,teal)+R(29,48,6,22,lilac))+R(50,42,20,4,white)+L('M52 57L60 46L68 57',white,2.4);
 const meru=row(5,0,0,(_,i)=>{const w=11+i*6,y=6+i*11;return R(60-w*.42,y+4,w*.84,9,orange)+P(`M${60-w} ${y+7}Q${60-w*.5} ${y+4} 60 ${y-4}Q${60+w*.5} ${y+4} ${60+w} ${y+7}z`,violet)})+L('M60 2V-5',cream,2.4)+R(42,61,36,9,cream)+D(55,60,10,10,red)+both(P('M10 70V52h4v-6h4v-6l8 30z',brown));
 const tea=steam(58,14)+P('M26 24H86Q88 62 66 64H46Q24 62 26 24z',white)+O(56,24,30,7,orange)+L('M85 32q16 -2 14 10q-2 11 -18 10',white,5)+O(56,66,38,4,cream)+P('M42 48Q42 34 58 34Q58 48 42 48zM60 50Q58 39 71 38Q73 50 60 50z',green)+L('M43 47l9 -8M61 49l7 -7',cream,1.4);
 const everest=P('M0 70L26 32L42 48L64 4L88 42L98 32L120 66V70z',violet)+P('M50 32L64 4L80 29L73 27L67 36L60 26L55 34z',white)+P('M18 44L26 32L34 40L28 40L24 46z',white)+P('M91 39L98 32L106 44L99 40z',white)+L('M4 40Q60 70 116 38',white,1.4)+[[14,46,red],[29,51,cream],[44,54,green],[60,54.500,orange],[75,53,sky],[90,49,pink]].map(([x,y,f])=>P(`M${x-5} ${y-1}h10v10l-5 -3l-5 3z`,f)).join('');
 const koala=C(26,24,17,'#8E9BD0')+C(94,24,17,'#8E9BD0')+C(26,25,10,pink)+C(94,25,10,pink)+O(60,40,35,31,'#A9B4E4')+eyes(60,36,16)+O(60,42,7,11,navy)+L('M58 37v5',white,2)+L('M54 58q6 5 12 0',navy,2)+both(O(38,48,5,3,pink));
 const maple=P('M60 -2L67 12L76 7L73 26L84 16L87 23L99 21L94 33L100 37L79 52L81 59L62 56V71H58V56L39 59L41 52L20 37L26 33L21 21L33 23L36 16L47 26L44 7L53 12z',red)+L('M60 54V20M60 46L42 34M60 46L78 34',pink,2);
 const cactus=P('M50 70V30a10 10 0 0 1 20 0V70z',green)+L('M34 36v8q0 9 9 9h9M86 30v10q0 9 -9 9h-9',green,9)+L('M56 34v30M64 34v30',cream,1.200)+eyes(60,40,5,navy)+L('M57.500 45q2.500 3 5 0',navy,1.800)+O(60,24,30,6.500,orange)+P('M46 23Q48 2 60 2T74 23Q60 28 46 23z',cream)+L('M47 18q13 5 26 0',red,3.4)+row(5,38,11,x=>C(x,26,1.600,red))+C(34,31,3.400,pink);
 const rio=P('M0 70Q10 36 26 40Q36 44 44 70z',green)+P('M78 70Q84 26 100 28Q114 32 120 70z',green)+P('M32 70Q46 50 60 50T88 70z',teal)+P('M56 50L55 20L22 21V15Q40 14 54 13H66Q80 14 98 15V21L65 20L64 50z',white)+C(60,7,5.600,white)+L('M60 22v26',lilac,1.600)+R(53,48,14,6,cream);

 const gateway=R(22,24,76,46,orange)+R(18,20,84,6,cream)+both(R(20,8,8,14,orange)+P('M19 9q5 -9 10 0z',cream)+R(38,10,7,11,orange)+P('M37 11q4.500 -8 9 0z',cream)+D(28,42,11,28,brown))+R(46,12,28,9,orange)+D(47,32,26,38,violet)+L('M47 45a13 13 0 0 1 26 0',cream,2.4)+R(22,32,20,3,cream)+R(78,32,20,3,cream);
 const filter=steam(54,8)+P('M40 14H70L66 50H44z',lilac)+P('M41 20H69L68 28H42z',brown)+R(37,11,36,5,white,2.500)+L('M47 32l1.500 14',white,3)+P('M28 44H82L77 66H33z','#A992F0')+R(25,42,60,5,white,2.500)+L('M36 51l2 10',white,3)+O(97,60,7,10,brown,30)+L('M93 68q3 -8 8 -15',cream,1.800)+O(17,62,5.500,8,brown,-25)+L('M19 69q-2 -7 -5 -13',cream,1.600);
 const qutub=P('M46 70L52 6H68L74 70z',red)+[[51,14,18],[49.500,26,21],[48,40,24],[46,56,28]].map(([x,y,w])=>R(x-1.500,y,w+3,3.600,cream,1)).join('')+L('M54 58l1 10M60 60v9M66 58l-1 10M55 44l.5 10M60 44v10M65 44l-.5 10M56 30v8M60 30v8M64 30v8',orange,1.800)+P('M53 6q7 -9 14 0z',cream)+both(R(8,50,24,20,orange)+D(13,54,13,16,violet)+R(6,47,28,4,cream));
 const wada=R(16,30,88,40,orange)+both(P('M12 70V24q12 -7 24 0V70z',red)+row(3,13,8.600,x=>R(x,17,5,8,red,1))+D(20,36,8,12,cream))+R(38,18,44,14,cream)+row(4,41,10,x=>D(x,20,7,11,brown))+P('M35 19L60 8L85 19z',violet)+D(46,38,28,32,brown)+L('M60 40V70',orange,1.600)+[[53,52],[67,52],[53,61],[67,61]].map(([x,y])=>C(x,y,1.800,cream)).join('');
 const charminar=both(R(24,8,10,62,white)+P('M22 9Q24 -3 29 -5Q34 -3 36 9z',cream)+R(22,20,14,3.500,orange)+R(22,36,14,3.500,orange)+D(26.500,25,5,9,violet))+R(34,28,52,42,white)+R(34,24,52,5,orange)+row(6,37,8,x=>D(x,31,5.600,8,violet))+D(43,43,34,27,violet)+D(48,49,24,21,pink);
 const gopuram=row(6,0,0,(_,i)=>{const w=40+i*9,y=8+i*9;return P(`M${60-w/2+3} ${y}H${60+w/2-3}L${60+w/2} ${y+9}H${60-w/2}z`,[pink,sky,cream,green,orange,pink][i])+row(3+i,60-(2+i)*4,8,x=>D(x-2,y+2,4,6,[red,violet,red,white,violet,red][i]))})+O(60,7,20,5,orange)+row(5,46,7,x=>P(`M${x-2.500} 4q2.500 -9 5 0z`,cream))+R(14,62,92,8,red)+D(52,52,16,18,brown);
 const howrah=both(P('M27 70V8H35V70z',red)+L('M31 10Q42 38 60 40M31 10Q16 40 0 48',red,4)+L('M41 28V54M50 37V54M18 35V54M8 44V54M41 54L50 37M50 54L60 40M31 54L41 28M18 54L8 44',red,2)+L('M29 60L33 68M33 60L29 68',cream,1.400))+R(0,52,120,5,cream)+L('M0 57H120',brown,2)+P('M46 64H76L71 70H51z',violet)+P('M54 63q7 -8 14 0z',cream);
 const beach=C(74,32,18,cream)+R(0,48,120,22,teal)+L('M62 54h24M66 60h16',cream,2.4)+P('M0 70V60Q36 50 74 70z',orange)+palm(36,66,46,green,1.35)+palm(20,68,30,green,1)+P('M84 68L98 40V66z',white)+P('M80 66H106L100 71H85z',red);
 const hawa=[[3,0],[5,1],[7,2],[7,3]].map(([n,i])=>{const w=n*12,x=60-w/2,y=8+i*16;return R(x-2,y+4,w+4,14,i%2?'#F4708F':red)+row(n,x+1,12,a=>P(`M${a-.500} ${y+5}q5.500 -10 11 0z`,cream)+D(a+2,y+6.500,6,9,white)+D(a+3.500,y+9,3,6.500,violet))}).join('')+L('M60 4V-5',cream,2)+P('M60 -5l8 2.500l-8 2.500z',cream);
 const bigben=P('M48 14L60 -10L72 14z',green)+R(48,13,24,9,cream)+row(4,50,5.500,x=>D(x,14.500,3.500,6,brown))+R(44,21,32,49,orange)+R(42,20,36,3,cream)+R(47,25,26,24,brown,2)+C(60,37,10,white)+L('M60 37V30M60 37L65 40',red,2)+row(4,48,6.600,x=>R(x,53,3.600,15,cream,1))+cloud(10,26)+cloud(88,40,white,.9)+both(R(0,56,42,14,brown)+row(3,6,12,x=>D(x,59,5,8,cream)+P(`M${x-1} 56l3.500 -7l3.500 7z`,brown)));
 const eiffel=P('M58 -4h4l2 24q3 28 20 50H70q-2 -12 -10 -12t-10 12H36Q53 48 56 20z',violet)+R(51,21,18,3.500,pink,1)+R(45,43,30,4,pink,1)+L('M56 28l8 10M64 28l-8 10',pink,1.600)+L('M50 58l8 -9M70 58l-8 -9',pink,1.600)+both(O(16,66,18,9,green)+C(12,58,8,green));
 const colosseum=P('M12 70V20Q30 8 60 10V8Q72 8 74 24L78 32Q104 34 108 46V70z',red)+P('M74 34Q104 34 108 46V70H74z',orange)+L('M12 34Q42 26 74 32M12 51Q50 44 108 52',cream,2.600)+row(5,16,11.500,(x,i)=>D(x,20-(i>0?2:0)+(i>3?1:0),7,10,violet))+row(5,16,11.500,x=>D(x,36,7,11,violet))+row(8,16,11.500,(x,i)=>D(x,54,7,13,i>4?red:violet))+row(3,78,9.500,x=>D(x,39,6,8,red))+cloud(88,18);
 const duomo=P('M12 70V46L36 34L60 12L84 34L108 46V70z',white)+[[12,46],[24,40],[36,32],[48,22],[60,10],[72,22],[84,32],[96,40],[108,46]].map(([x,y])=>R(x-1.800,y-2,3.600,72-y,pink)+P(`M${x-3} ${y}L${x} ${y-13}L${x+3} ${y}z`,orange)).join('')+C(60,33,6,violet)+C(60,33,3,cream)+D(53,48,14,22,brown)+both(D(38.500,52,7,18,brown)+D(26.500,55,7,15,brown)+D(50.500,30,3,10,violet));
 const liberty=[-64,-42,-21,0,21,42,64].map(a=>`<g transform="rotate(${a} 62 28)">${P('M59 14L62 -8L65 14z',green)}</g>`).join('')+P('M36 70Q36 54 54 52H72Q92 54 92 70z',green)+P('M46 24Q46 14 62 14T78 24V38Q76 54 62 54T46 38z','#35B598')+P('M42 26Q62 10 82 26V19Q62 3 42 19z',green)+L('M46 27Q44 42 48 48M78 27Q80 42 76 48',green,4)+eyes(62,34,7,navy)+L('M58 43q4 3.500 8 0M62 36v4',navy,1.800)+L('M46 66q14 -8 34 -6M54 70q12 -6 30 -3',cream,1.600)+L('M34 70Q22 56 22 34',green,8)+R(14,28,16,5,cream,2)+P('M16 28Q14 16 22 6Q32 16 28 28z',orange)+P('M19 28Q19 20 22 16Q27 22 25 28z',cream);
 const tokyo=P('M57 6h6l2 20l5 18l14 26H72Q68 56 60 56T48 70H36L50 44L55 26z',red)+L('M60 6V-10',white,2.600)+R(52,24,16,5,white,1)+R(45,42,30,6,white,1)+L('M56 32l9 9M64 32l-9 9M50 51l-5 14M70 51l5 14',cream,1.800)+both(R(4,48,12,22,violet)+R(17,40,13,30,navy)+row(3,0,0,(_,i)=>R(20,44+i*8,3,4,cream)+R(25,44+i*8,3,4,cream)));
 const dubai=P('M58 -10h2.500l1.500 20l3 2v12l4 2v14l4 2V70H45V40l4 -2V24l4 -2V10l4 -2z',white)+L('M60 12V70',lilac,1.800)+L('M53 26h12M49 42h20M46 56h26',teal,1.800)+P('M86 70V26Q112 40 110 70z',orange)+L('M86 26V20M90 40q9 5 12 12M89 54q10 2 15 6',white,2)+R(10,44,11,26,teal)+R(23,34,12,36,violet)+row(4,0,0,(_,i)=>R(26,39+i*8,6,3,cream))+P('M10 44L21 36V44z',teal);
 const mbs=both(P('M17 70L22 24H35L38 70z',white)+L('M22 34h14M21 44h15.500M20 54h17M19 63h18.500',teal,1.800))+P('M49 70L51 24H69L71 70z',white)+L('M51 34h18M51 44h18M50 54h20M50 63h20',teal,1.800)+P('M8 14Q60 22 116 10Q112 24 98 25H22Q10 24 8 14z',red)+row(6,24,14,x=>C(x,13+(x>80?-1:1),4,green));
 const mosque=P('M34 46Q34 16 60 14Q86 16 86 46z',sky)+R(28,44,64,26,white)+L('M60 14V5',orange,2.200)+P('M63 -2a5 5 0 1 0 0 8a4 4 0 1 1 0 -8z',orange)+both(P('M22 46q0 -13 13 -13t13 13z',teal)+R(12,14,6,56,white)+P('M11 15L15 -2L19 15z',teal)+R(10,28,10,3,orange)+D(34,53,9,17,teal))+row(5,42,8,x=>D(x-1.500,36,4,8,cream))+D(52,50,16,20,red);
 const opera=P('M10 58Q14 30 38 20Q34 44 42 58z',white)+P('M32 58Q34 18 64 4Q56 36 66 58z',white)+P('M58 58Q62 26 86 16Q80 40 88 58z',white)+P('M82 58Q86 38 106 32Q100 48 106 58z',white)+L('M17 55Q21 38 34 27M40 55Q43 26 58 13M65 55Q68 34 81 24M88 55Q91 44 100 39',orange,2)+P('M4 57H116L110 67H10z',orange)+L('M0 70q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0',white,2.400);
 const cn=P('M55 70L58 26H62L65 70z',white)+L('M60 10V-11',red,3)+P('M58 12h4v16h-4z',white)+O(60,26,14,5,red)+R(48,21,24,5,white,2)+P('M50 30h20l-5 6h-10z',white)+both(R(4,46,14,24,violet)+R(20,36,14,34,teal)+R(36,50,13,20,violet)+row(3,0,0,(_,i)=>R(23,41+i*9,3,4,cream)+R(28,41+i*9,3,4,cream)+R(8,50+i*7,6,2.600,cream)))+P('M70 70a16 13 0 0 1 32 0z',white)+L('M74 63q12 -5 24 0',lilac,1.800);
 const sagrada=[[30,22],[44,6],[76,6],[90,22]].map(([x,y])=>P(`M${x-7} 70Q${x-8} ${y+22} ${x} ${y}Q${x+8} ${y+22} ${x+7} 70z`,orange)+C(x,y,3,red)+L(`M${x} ${y+14}v3M${x-2} ${y+22}v3M${x+2} ${y+22}v3M${x-3} ${y+31}v3M${x+3} ${y+31}v3`,brown,1.900)).join('')+P('M52 60Q50 20 60 -6Q70 20 68 60z',cream)+L('M60 -6V-12M57 -9h6',red,2)+P('M22 70V54L60 36L98 54V70z',brown)+D(52,50,16,20,cream)+C(60,46,2.500,red)+both(D(33,56,9,14,cream));
 const watarun=P('M56 24L60 -8L64 24z',cream)+P('M50 44Q54 28 56 20H64Q66 28 70 44z',white)+P('M44 58L50 42H70L76 58z',cream)+P('M34 70L42 56H78L86 70z',white)+L('M54 30h12M51 41h18M47 49h26M43 58h34M39 65h42',red,2)+both(P('M16 70L22 26L28 70z',cream)+L('M20 46h4M18.500 56h7M17.500 64h9',red,1.800)+P('M12 70h20v-4H12z',white))+D(55,59,10,11,violet);

 // ---- food scenes for cuisines ----
 const leaf=O(60,56,56,14,green)+L('M8 56H112',"#3DB795",1.800)+row(7,24,12,x=>L(`M${x} 56l5 -7M${x} 56l5 7`,'#3DB795',1.200));
 const plateOf=(f=white,rim=lilac)=>O(60,56,52,14,f)+O(60,55,40,9.500,rim);
 const chilli=(x,y,t=0,f=red)=>`<g transform="translate(${x} ${y}) rotate(${t})">${P('M0 0q9 -6 22 3q-13 5 -20 3q-4 -2 -2 -6z',f)+L('M0 1q-4 -2 -4 -6',green,2.400)}</g>`;
 const herb=(x,y,t=0)=>O(x,y,5,2.600,green,t-25)+O(x+6,y-2,5,2.600,green,t+25);
 const lime=(x,y,r=8)=>C(x,y,r,green)+C(x,y,r*.8,cream)+[0,60,120].map(a=>`<g transform="rotate(${a} ${x} ${y})">${L(`M${x-r*.7} ${y}h${r*1.4}`,green,1.300)}</g>`).join('');
 const prawn=(x,y,s=1,f=orange)=>`<g transform="translate(${x} ${y}) scale(${s})">${L('M-14 8Q-16 -14 4 -14Q20 -12 16 6',f,11)+L('M-9 -9l5 6M1 -14l1 8M12 -9l-5 5',cream,2)+P('M10 6l-3 13l8 -5l8 4l-2 -13z',red)+C(-14,3,1.500,navy)}</g>`;
 const dosa=leaf+P('M14 50L92 14Q106 18 104 34L30 60Q14 60 14 50z',orange)+P('M92 14Q106 18 104 34Q96 34 92 14z',brown)+L('M30 48L88 22M40 51L94 30',cream,2)+C(76,55,9,white)+C(76,55,6.500,green)+C(97,52,9,white)+C(97,52,6.500,red);
 const thali=leaf+P('M36 54Q40 22 60 22T84 54z',white)+row(5,46,7,(x,i)=>L(`M${x} ${36+i%2*8}l3 2`,lilac,1.800))+P('M48 28Q60 12 74 28Q78 38 70 36Q66 46 60 36Q52 42 48 28z',red)+herb(58,24)+C(24,52,9,brown)+C(24,51,6.500,orange)+C(97,52,9,brown)+C(97,51,6.500,cream)+chilli(84,30,-20)+chilli(16,34,20);
 const platter=C(60,36,36,white)+C(60,36,31,lilac)+C(60,22,9,brown)+C(60,22,6.500,orange)+C(80,31,9,brown)+C(80,31,6.500,green)+C(40,31,9,brown)+C(40,31,6.500,cream)+P('M44 56a16 14 0 0 1 32 0q-16 9 -32 0z',white)+row(3,53,7,(x,i)=>L(`M${x} ${52-i%2*3}l3 1`,orange,1.800))+C(60,41,4,red);
 const loaf=P('M18 62V38Q10 14 36 16H86Q110 16 102 38V62Q102 66 98 66H22Q18 66 18 62z',orange)+P('M26 60V38Q18 22 36 22H60Q74 22 68 38V60z',cream)+L('M80 24l-4 12M92 26l-4 12M94 44l-6 10',brown,3)+C(40,40,2,orange)+C(52,34,2,orange)+C(48,50,2,orange)+C(36,52,1.600,orange);
 const pancakes=plateOf()+[52,42,32].map((y,i)=>R(26+i,y-5,68-i*2,11,orange,5.500)+R(28+i,y-5,64-i*2,4,cream,2)).join('')+P('M32 26Q60 16 88 26Q90 32 84 32V42a3 3 0 0 1 -6 0V34H50V48a3 3 0 0 1 -6 0V34Q30 34 32 26z',brown)+R(52,15,16,9,cream,2)+C(80,20,5,red)+C(88,23,4.500,violet)+herb(76,14);
 const latte=O(56,62,46,9,white)+P('M22 20H86Q90 58 66 60H42Q18 58 22 20z',red)+L('M86 28q18 -3 16 10q-2 11 -20 11',red,6)+O(54,20,32,9.500,white)+O(54,20,28,7.500,brown)+P('M54 26Q42 20 47 15.500Q51 13.500 54 17Q57 13.500 61 15.500Q66 20 54 26z',cream)+L('M30 34q1 10 6 16',pink,3)+steam(54,6,white);
 const puri=(x,y,f=cream)=>C(x,y,12.500,orange)+O(x,y-5,8.500,5,brown)+O(x,y-6,6.500,3.500,f)+C(x-3,y-7,1.500,red)+C(x+3,y-6,1.500,green)+L(`M${x-8} ${y+3}q3 5 8 5`,cream,1.800);
 const chaat=plateOf(teal,sky)+puri(30,44)+puri(90,44)+puri(60,48)+puri(45,26)+puri(75,26)+L('M44 12l3 3M60 8v4M76 12l-3 3',cream,2.200);
 const fish=plateOf()+P('M18 42Q46 12 82 36L104 20Q100 42 106 60L82 48Q46 68 18 42z',sky)+P('M18 42Q46 68 82 48L84 42Q50 48 18 42z',white)+C(33,38,3.200,white)+C(33,38,1.700,navy)+L('M44 30q6 10 0 20',teal,2.400)+row(3,54,10,x=>L(`M${x} 36q4 5 0 10`,teal,2))+P('M52 27Q62 12 72 29z',teal)+lime(98,60,7)+herb(22,58);
 const cake=plateOf(white,pink)+P('M22 30L84 16L98 34V56H22z',pink)+P('M22 38H98V46H22z',cream)+P('M22 30L84 16Q98 20 98 34H22z',white)+row(6,28,13,x=>C(x,34,5.500,white))+C(62,16,7,red)+L('M62 9q2 -8 9 -9',green,2.400)+L('M58 14l2 -2',white,1.800)+[[40,51],[60,51],[82,51]].map(([x,y])=>C(x,y,1.800,red)).join('');
 const biryani=P('M18 40H102Q102 68 76 70H44Q18 68 18 40z',orange)+L('M24 50q36 9 72 0',brown,2.400)+R(12,36,96,7,brown,3.500)+P('M22 37Q30 8 60 8T98 37z',cream)+row(6,34,10,(x,i)=>L(`M${x} ${30-i%3*6}l4 -3`,i%2?orange:white,2.600))+P('M58 24Q66 8 80 16Q88 26 76 32Q64 34 58 24z',brown)+L('M80 17l10 -9',white,4.500)+C(91,7,3.200,white)+O(42,24,8,6,white)+C(42,24,3.600,orange)+herb(56,14);
 const irani=plateOf()+P('M14 48Q14 26 38 26T62 48z',orange)+R(12,46,52,6,cream,3)+R(14,51,48,8,orange,4)+L('M26 34q5 -4 10 -4',cream,2.400)+P('M72 18H102L98 62H76z',white)+P('M74 26H100L97.500 58H76.500z',brown)+L('M80 32l1.500 20',orange,2.600)+steam(88,12,white);
 const pizza=C(60,36,36,orange)+C(60,36,30,cream)+[[48,22],[72,26],[44,44],[64,50],[80,44]].map(([x,y])=>C(x,y,6,red)+C(x-1.500,y-1.500,1.500,pink)).join('')+herb(56,35)+herb(70,37,60)+herb(36,32,90)+L('M60 6V66M34 51L86 21M34 21L86 51',orange,1.500);
 const rice=(x,y,top)=>O(x,y+7,21,9,white)+R(x-21,y-3,42,11,white,5)+top;
 const sushi=R(12,58,96,7,brown,2)+R(24,64,10,6,brown)+R(86,64,10,6,brown)+rice(36,48,P('M12 46Q16 28 38 30Q60 32 60 46Q36 40 12 46z',orange)+L('M24 36l5 5M34 33l5 6M45 34l5 6',cream,2.200))+R(70,30,34,27,navy,5)+O(87,30,17,8,navy)+O(87,30,14,6,white)+O(87,30,6,3,red)+C(58,18,6,green)+C(63,14,4.500,green)+L('M14 14L50 4M16 20L52 10',cream,2.600);
 const crab=both(L('M36 48q-16 0 -20 12M38 54q-10 4 -12 14M36 42q-14 -4 -22 4',red,4)+L('M34 36Q18 32 20 20',red,5)+P('M20 24Q6 16 14 2Q18 6 18 12Q22 4 30 4Q34 18 20 24z',red))+O(60,44,31,21,red)+L('M40 40q20 -12 40 0',pink,3)+both(L('M52 26V16',red,3)+C(52,14,4.500,white)+C(52.500,14,2.200,navy))+L('M54 52q6 5 12 0',cream,2.400);
 const mangalore=leaf+C(36,38,23,brown)+C(36,38,18,white)+C(36,38,11,sky)+L('M20 24l-4 -5M54 24l4 -5',brown,2.400)+prawn(80,36,1.350,orange)+herb(52,60)+chilli(56,62,-6);
 const skewer=(y,t)=>`<g transform="rotate(${t} 60 ${y})">${L(`M6 ${y}H114`,cream,2.600)+R(24,y-7,17,14,brown,6)+R(42,y-6,9,12,green,3)+R(52,y-7,17,14,orange,6)+R(70,y-6,9,12,red,3)+R(80,y-7,17,14,brown,6)+L(`M28 ${y-3}h7M56 ${y-3}h7M84 ${y-3}h7`,cream,1.800)}</g>`;
 const kebab=plateOf()+skewer(20,-8)+skewer(40,-8)+C(28,58,6,red)+lime(92,58,7);
 const paratha=O(60,48,50,20,white)+O(60,44,42,17,orange)+O(60,42,38,14.500,cream)+[[42,40],[58,35],[76,40],[66,49],[48,48]].map(([x,y])=>O(x,y,5,2.600,orange,15)).join('')+P('M54 34l12 -3l6 6l-12 4z',white)+P('M54 34v4l6 7v-4zM60 41l12 -4v4l-12 4z',sky)+C(20,22,11,red)+C(20,21,7.500,orange)+C(100,22,11,green)+C(100,21,7.500,white)+chilli(80,58,-10,green);
 const vadapav=plateOf()+P('M26 32Q24 8 60 8T94 32z',orange)+L('M40 18q6 -5 14 -5',cream,3)+R(22,31,76,7,green,3.500)+C(60,37,15,brown)+C(38,38,8,brown)+C(82,38,8,brown)+L('M50 32q6 -5 12 -3',orange,2.400)+P('M26 42H94Q96 58 82 58H38Q24 58 26 42z',orange)+L('M34 42q6 6 12 0t12 0t12 0t12 0',red,3.400)+chilli(92,22,-30,green);
 const momo=(x,y)=>P(`M${x-15} ${y+9}Q${x-18} ${y-6} ${x} ${y-13}Q${x+18} ${y-6} ${x+15} ${y+9}z`,white)+L(`M${x} ${y-12}q-9 5 -10 13M${x} ${y-12}q-3 6 -3 13M${x} ${y-12}q4 6 4 13M${x} ${y-12}q10 5 11 13`,lilac,1.800);
 const momos=steam(60,10)+momo(38,33)+momo(82,33)+momo(60,36)+R(14,42,92,24,orange,4)+R(14,42,92,5,brown,2.500)+R(14,61,92,5,brown,2.500)+row(8,25,10,x=>L(`M${x} 49v10`,brown,1.800));
 const karahi=P('M16 32H88Q86 62 62 64H42Q18 62 16 32z',navy)+L('M14 34q-10 -2 -8 -10M90 34q10 -2 8 -10',navy,4.500)+O(52,32,36,11,red)+O(40,30,8,5,orange,-10)+O(62,34,9,5,orange,10)+O(56,27,7,3.500,orange)+L('M32 34q10 5 22 1',cream,2.400)+herb(48,24)+P('M76 66Q72 44 92 36Q114 36 114 56Q108 70 76 66z',cream)+[[88,48],[100,46],[96,58]].map(([x,y])=>O(x,y,3.500,2.200,orange)).join('');
 const dhokla=plateOf()+[[22,38],[62,38],[42,16]].map(([x,y])=>P(`M${x} ${y}l8 -8h30l-6 8z`,cream)+R(x,y,32,16,'#F7C948',2)+C(x+8,y+7,1.600,orange)+C(x+18,y+10,1.600,orange)+C(x+25,y+5,1.600,orange)+herb(x+14,y-3)+C(x+25,y-4,1.600,brown)).join('')+chilli(88,30,-30,green);
 const rosogolla=P('M18 36H102Q100 66 74 68H46Q20 66 18 36z',red)+O(60,36,42,12,cream)+C(42,30,13,white)+C(78,30,13,white)+C(60,24,14,white)+L('M52 18q4 -4 8 -4M34 26q3 -4 6 -4M71 26q3 -4 6 -4',lilac,2.200)+L('M30 48q30 10 60 0',cream,2.400);
 const noodles=P('M30 30H90L82 70H38z',red)+P('M30 30L24 20H96L90 30z',white)+[[38,18],[50,12],[62,14],[74,12],[82,19]].map(([x,y],i)=>L(`M${x-8} 22q0 ${y-26} 8 ${y-24}t8 12`,i%2?orange:cream,3.600)).join('')+C(60,48,10,cream)+star(60,48,8,red)+L('M66 12L96 -6M72 15L106 0',brown,3)+C(44,20,3,green)+C(70,21,3,green);
 const thaibowl=steam(48,8)+P('M16 34H104Q102 66 74 68H46Q18 66 16 34z',violet)+O(60,34,44,12,cream)+O(60,34,39,9.500,orange)+prawn(52,28,.8,pink)+lime(84,30,8)+chilli(62,38,-6)+herb(34,36)+L('M30 48q30 10 60 0',pink,2.400);
 const taco=P('M16 58Q18 14 60 14T104 58z',orange)+row(7,24,12,(x,i)=>C(x,[42,27,18,14,18,27,42][i],8,[green,red,green,cream,green,red,green][i]))+P('M12 62Q16 24 58 24T104 62z',cream)+[[36,48],[54,38],[72,46],[52,54],[86,54]].map(([x,y])=>C(x,y,2.200,orange)).join('')+lime(100,18,8);
 const wrap=`<g transform="rotate(28 60 40)">${C(50,8,8,green)+C(62,5,8,brown)+C(71,9,6,red)+R(43,10,34,34,cream,5)+C(54,20,2,orange)+C(66,17,2,orange)+P('M42 28L78 22V70Q60 76 42 70z',red)+L('M42 40L78 32M42 52L78 44M42 64L78 56',white,3)}</g>`+C(20,58,8,brown)+C(34,62,8,brown)+C(26,48,8,brown)+C(24,46,1.500,cream)+C(18,57,1.500,cream)+C(34,60,1.500,cream);
 const salad=C(40,24,12,green)+C(60,18,14,'#3DB795')+C(82,24,12,green)+C(50,26,7,red)+C(74,28,7,red)+R(56,20,11,11,white,2)+R(32,26,10,10,white,2)+O(66,14,5,3.500,violet)+O(86,30,5,3.500,violet)+P('M16 32H104Q102 66 74 68H46Q18 66 16 32z',teal)+L('M28 46q32 10 64 0',cream,2.400);
 const cone=P('M44 38H76L60 74z',orange)+L('M50 40L66 60M60 40L70 52M70 40L54 60M60 40L50 52',brown,1.500)+C(48,28,13,pink)+C(72,28,13,cream)+C(60,14,13,white)+R(42,33,36,7,brown,3.500)+C(60,0,4,red)+L('M54 8l3 3M64 12l3 -3M44 24l3 3M74 24l3 -2',red,2);
 const cloche=R(14,58,92,6,white,3)+P('M20 56a40 38 0 0 1 80 0z',lilac)+L('M32 48Q34 32 48 26',white,4)+C(60,14,5,orange)+R(18,53,84,5,orange,2.500);
 const cutlery=C(60,38,28,white)+C(60,38,20,cream)+star(60,38,13,red)+R(15,30,5,38,red,2.500)+L('M11 8V22M17.500 8V22M24 8V22M11 22q6.500 8 13 0',red,3)+R(100,34,5,34,red,2.500)+P('M99 36V12Q110 14 108 36z',red);

 // ---- [scene, shape, edge, sky, ground, lettering, name layout, details behind the scene] ----
 // layouts: b = inside, below the scene; t = inside, above it; s = lettering across the front, over the edge
 const COUNTRY={
  India:[taj,'arch',pink,violet,green,white,'b',star(30,14,4)+star(92,16,5)],
  UK:[bus,'perf',cream,sky,navy,white,'b',cloud(14,24)+cloud(88,36)],
  USA:[burger,'scallop',red,sky,sky,red,'s',star(22,22,5,white)+star(98,18,5,white)],
  France:[croissant,'shield',violet,pink,pink,violet,'t',''],
  Italy:[pisa,'box',green,sky,green,white,'b',''],
  Spain:[paella,'burst',red,orange,orange,red,'s',''],
  Portugal:[tram,'ticket',teal,sky,teal,white,'b',''],
  Germany:[beer,'tag',red,violet,red,cream,'b',star(24,34,5)+star(97,44,5)],
  Netherlands:[windmill,'oct',orange,sky,green,violet,'s',''],
  Switzerland:[matter,'shield',red,sky,green,red,'s',''],
  Greece:[santorini,'round',teal,cream,sky,teal,'s',''],
  'Türkiye':[cappa,'box',violet,lilac,orange,white,'b',''],
  UAE:[dallah,'hex',green,red,red,green,'s',star(28,22,4)+star(94,16,4)],
  Egypt:[pyramids,'perf',orange,cream,violet,cream,'b',''],
  Japan:[fuji,'flower',red,pink,navy,red,'s',''],
  'South Korea':[bibim,'tag',navy,lilac,lilac,navy,'s',''],
  China:[panda,'round',red,cream,cream,red,'s',''],
  Thailand:[elephant,'arch',green,cream,green,white,'b',''],
  Vietnam:[halong,'ticket',red,cream,teal,white,'b',''],
  Singapore:[supertrees,'oct',violet,pink,green,violet,'s',star(44,8,4,white)+star(80,10,4,white)],
  Malaysia:[petronas,'perf',pink,violet,red,cream,'b',star(18,18,4)+star(100,14,5)+star(60,16,4)],
  Indonesia:[meru,'arch',orange,sky,green,white,'b',cloud(82,26)],
  'Sri Lanka':[tea,'flower',green,pink,pink,green,'s',''],
  Nepal:[everest,'hex',red,sky,violet,red,'s',''],
  Australia:[koala,'burst',green,cream,cream,green,'s',''],
  Canada:[maple,'box',red,white,white,red,'b',''],
  Mexico:[cactus,'scallop',violet,pink,orange,violet,'s',''],
  Brazil:[rio,'tag',green,cream,teal,white,'b','']
 };
 const CITY={
  Mumbai:[gateway,'perf',pink,sky,violet,white,'b',cloud(86,8,white,.7)],
  Bengaluru:[filter,'arch',green,orange,green,white,'b',''],
  Delhi:[qutub,'tag',violet,cream,green,white,'b',''],
  Pune:[wada,'round',violet,sky,green,violet,'s',''],
  Hyderabad:[charminar,'ticket',green,teal,orange,white,'b',star(60,12,5)],
  Chennai:[gopuram,'box',red,violet,red,cream,'b',star(20,20,4)+star(100,20,4)],
  Kolkata:[howrah,'oct',cream,sky,teal,red,'s',''],
  Goa:[beach,'scallop',orange,pink,orange,red,'s',''],
  Jaipur:[hawa,'shield',orange,sky,sky,red,'s',''],
  London:[bigben,'arch',red,lilac,red,white,'b',''],
  Paris:[eiffel,'flower',pink,cream,green,violet,'s',''],
  Rome:[colosseum,'perf',cream,pink,green,white,'b',''],
  Milan:[duomo,'hex',violet,sky,orange,violet,'s',''],
  'New York':[liberty,'box',orange,violet,violet,red,'s',star(100,14,4)],
  Tokyo:[tokyo,'round',navy,pink,navy,red,'s',''],
  Dubai:[dubai,'tag',orange,sky,cream,red,'b',''],
  Singapore:[mbs,'burst',teal,cream,teal,red,'s',''],
  Istanbul:[mosque,'box',teal,pink,teal,white,'b',''],
  Sydney:[opera,'ticket',orange,sky,teal,white,'b',''],
  Toronto:[cn,'shield',teal,pink,sky,violet,'s',''],
  Barcelona:[sagrada,'scallop',green,sky,brown,red,'s',''],
  Bangkok:[watarun,'oct',red,sky,orange,red,'s','']
 };
 // places without their own drawing yet still get a stamp that stays the same for that name
 const skyline=both(R(8,44,16,26,violet)+R(26,28,16,42,red)+R(44,38,14,32,teal)+row(3,0,0,(_,i)=>R(30,34+i*10,3,5,cream)+R(35,34+i*10,3,5,cream)+R(12,49+i*7,8,2.600,cream)))+R(51,14,18,56,white)+P('M51 14L60 0L69 14z',orange)+row(5,0,0,(_,i)=>R(55,20+i*9,10,3.500,violet));
 const suitcase=L('M48 20V8H72V20',brown,5)+R(24,18,72,50,orange,8)+R(36,18,7,50,brown)+R(77,18,7,50,brown)+C(60,36,8,cream)+star(60,36,7,red)+R(50,50,20,9,sky,2)+C(34,69,3,navy)+C(86,69,3,navy);
 const globe=C(60,34,33,white)+C(60,34,30,sky)+P('M38 16Q52 8 60 14Q58 26 48 28Q46 38 36 36Q28 26 38 16zM66 34Q82 28 88 40Q82 56 70 60Q62 50 66 34zM70 8Q80 10 84 18Q76 22 70 16z',green)+`<g transform="rotate(-20 60 34)">${L('M22 40Q60 60 98 40',white,2.400)}</g>`+P('M88 22l12 -10l3 3l-7 13l8 3l-1 3l-10 -2l-5 5l-3 -1l2 -6z',red);
 const bowl=steam(60,14)+P('M22 30H98Q96 64 70 66H50Q24 64 22 30z',red)+O(60,30,38,8,cream)+L('M34 30q6 -5 12 0t12 0t12 0t12 0',orange,3)+L('M70 26L98 2M77 27L106 8',brown,3)+R(46,65,28,4,white,2)+L('M32 44q28 10 56 0',cream,2.400);
 const CUISINE={
  'South Indian':[dosa,'arch',orange,sky,violet,white],
  Andhra:[thali,'burst',red,cream,cream,red,'s'],
  Bakery:[loaf,'perf',pink,violet,red,white],
  Brunch:[pancakes,'scallop',violet,sky,sky,violet,'s'],
  'Café':[latte,'round',brown,cream,cream,brown,'s'],
  Chaat:[chaat,'ticket',green,pink,violet,white],
  Coastal:[fish,'box',teal,orange,teal,white],
  Desserts:[cake,'flower',red,sky,sky,red,'s'],
  Hyderabadi:[biryani,'tag',green,violet,green,white],
  'Irani café':[`<g transform="translate(9 8) scale(.85)">${irani}</g>`,'hex',orange,green,green,red,'s'],
  Italian:[pizza,'shield',green,sky,sky,green,'s'],
  Japanese:[sushi,'perf',orange,pink,violet,white],
  'Malvani seafood':[crab,'round',navy,sky,sky,navy,'s'],
  Mangalorean:[mangalore,'oct',green,pink,pink,green,'s'],
  Mughlai:[kebab,'arch',violet,pink,violet,cream],
  'North Indian street food':[paratha,'box',red,violet,violet,red,'s'],
  'Street food':[vadapav,'ticket',red,sky,red,white],
  Tibetan:[momos,'tag',red,teal,red,cream],
  Indian:[platter,'round',orange,sky,sky,red,'s'],
  'North Indian':[karahi,'perf',cream,green,red,white],
  Punjabi:[karahi,'flower',orange,cream,cream,red,'s'],
  Gujarati:[dhokla,'scallop',red,sky,sky,red,'s'],
  Bengali:[rosogolla,'hex',red,sky,sky,red,'s'],
  Maharashtrian:[vadapav,'shield',orange,violet,violet,red,'s'],
  Goan:[plateOf(white,sky)+prawn(58,30,1.500,orange)+lime(94,54,8)+herb(24,56),'burst',teal,cream,cream,teal,'s'],
  Kerala:[mangalore,'arch',green,cream,brown,white],
  Seafood:[crab,'box',teal,cream,teal,white],
  Chinese:[noodles,'round',red,sky,sky,red,'s'],
  Thai:[thaibowl,'tag',violet,cream,green,white],
  Korean:[bibim,'scallop',navy,pink,pink,navy,'s'],
  Vietnamese:[bowl,'oct',green,cream,cream,green,'s'],
  Mexican:[taco,'perf',green,violet,red,white],
  American:[burger,'box',navy,sky,red,white],
  French:[croissant,'arch',navy,pink,navy,white],
  Spanish:[paella,'ticket',red,cream,red,white],
  Mediterranean:[salad,'round',teal,cream,cream,teal,'s'],
  'Middle Eastern':[wrap,'hex',green,sky,sky,green,'s'],
  'Fast food':[burger,'flower',orange,cream,cream,red,'s'],
  'Ice cream':[cone,'arch',pink,sky,violet,white],
  Healthy:[salad,'box',green,pink,green,white],
  Pizza:[pizza,'burst',red,sky,sky,red,'s']
 };
 // people type cuisines themselves, so ignore case and accents, and let close relatives share a drawing
 const plain=s=>String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
 const ALIAS={cafe:'Café',coffee:'Café',coffeeshop:'Café',irani:'Irani café',parsi:'Irani café',dessert:'Desserts',sweets:'Bengali',breakfast:'Brunch',biryani:'Hyderabadi',mughal:'Mughlai',mangalore:'Mangalorean',malvani:'Malvani seafood',fish:'Coastal',momos:'Tibetan',nepali:'Tibetan',nepalese:'Tibetan',sushi:'Japanese',marathi:'Maharashtrian',keralite:'Kerala',malayali:'Kerala',tamil:'South Indian',udupi:'South Indian',indochinese:'Chinese',asian:'Chinese',burger:'Fast food',burgers:'Fast food',lebanese:'Middle Eastern',turkish:'Middle Eastern',arabic:'Middle Eastern',arabian:'Middle Eastern',greek:'Mediterranean',vegan:'Healthy',salad:'Healthy',gelato:'Ice cream'};
 const CUISKEY=Object.fromEntries(Object.keys(CUISINE).map(k=>[plain(k),k]));
 const cuisine=name=>CUISINE[CUISKEY[plain(name)]||ALIAS[plain(name)]];
 const SPAREFOOD=[bowl,cloche,cutlery];
 const SPARE=[skyline,suitcase,globe,bowl],SPAREC=[[pink,violet,green,white],[orange,sky,violet,white],[green,cream,red,white],[violet,pink,teal,white],[red,lilac,navy,white]],SPARES=['perf','box','ticket','arch','tag'];
 function spare(name,kind){let h=7;for(const ch of name)h=(h*31+ch.codePointAt(0))>>>0;const [edge,bg,gr,ink]=SPAREC[h%5];return [kind==='cuisines'?SPAREFOOD[(h>>>3)%3]:SPARE[(h>>>3)%4],SPARES[(h>>>6)%5],edge,bg,gr,ink,'b','']}

 const xml=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
 // a long name with a space in it goes on two lines, split as evenly as possible
 const lines=n=>{if(n.length<=12||!n.includes(' '))return [n];const w=n.split(' ');let best;for(let i=1;i<w.length;i++){const p=[w.slice(0,i).join(' '),w.slice(i).join(' ')],l=Math.max(p[0].length,p[1].length);if(!best||l<best.l)best={l,p}}return best.p};
 let uid=0;
 function svg(name,kind){
  let [scene,shape,edge,bg,ground,ink,lay='b',back='']=(kind==='cuisines'?cuisine(name):(kind==='cities'?CITY:COUNTRY)[name])||spare(name,kind);
  const ls=lines(name.toUpperCase()),two=ls.length>1;if(two&&lay==='b'){lay='s';ink=ground}
  const s=SH[shape],id='st'+(++uid),max=lay==='s'?108:lay==='t'?s.t:s.b;
  const long=Math.max(...ls.map(l=>l.length)),size=Math.min(two?18:lay==='s'?25:21,max/(long*.66));
  const y=lay==='t'?35:two?90+size*.2:lay==='s'?98+size*.25:97+size*.36,[top,k]=lay==='t'?[38,.94]:two?[14,.9]:lay==='s'?[18,.94]:s.hole?[25,.83]:[16,.96]; // a tag's scene sits lower, clear of its hole
  const text=extra=>ls.map((l,i)=>`<text x="60" y="${(y+i*size*.98).toFixed(1)}" text-anchor="middle" font-size="${size.toFixed(1)}" ${l.length*.66*size>max-.5?`textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''} ${extra}>${xml(l)}</text>`).join('');
  return `<svg class="stsvg" viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="${id}"><path d="${s.i}"/></clipPath></defs>
   <path d="${s.o}" fill="${edge}"/><g clip-path="url(#${id})"><rect width="120" height="120" fill="${bg}"/><rect y="${top+70*k-1}" width="120" height="60" fill="${ground}"/><g transform="translate(${60-60*k} ${top}) scale(${k})">${back+scene}</g></g>
   ${s.hole?`<circle cx="60" cy="13" r="4" fill="${white}" stroke="${edge}" stroke-width="2"/>`:''}
   ${lay==='s'?text(`fill="${white}" stroke="${white}" stroke-width="7" stroke-linejoin="round"`):''}${text(`fill="${ink}"`)}</svg>`;
 }
 return {svg,countries:Object.keys(COUNTRY),cities:Object.keys(CITY),cuisines:Object.keys(CUISINE)};
})();
