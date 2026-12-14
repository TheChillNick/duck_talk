const ink='#07132c', blue='#28ebf0', gold='#ffdc26', white='#ffffda'
module.exports=t=>{
 const a=2*Math.PI*(t%1),{sin,cos,pow}=Math,
 talk=(.5+.5*cos(2*a))*(.5+.34*cos(14*a)+.16*sin(24*a)),
 blink=Math.max(.06,1-pow(Math.max(0,cos(2*a+2)),150)),
 many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
 p=(d,f='none',s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
 e=(x,y,r,h,f,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
 grad=(id,c,d)=>`<linearGradient id="${id}" x2="0.28" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" stroke-linecap="round" stroke-linejoin="round">
 <defs>
 <radialGradient id="halo"><stop stop-color="#106589"/><stop offset="1" stop-color="${ink}"/></radialGradient>
 ${grad('duck','#fffb66','#ffb416')}${grad('ear','#3471a6','#0c244e')}${grad('bill','#ff9745','#ff4b22')}
 </defs>
 <rect width="1280" height="720" fill="url(#halo)"/>
 ${many(65,i=>{
 const x=i*20,y=333+18*sin(i*.21+2*a),
 h=3+(.52+.48*cos(i*.53-4*a))*(18+139*pow(cos(i*.16+a),4))*(.64+.5*talk)
 const u=Math.min(1,h/37),v=Math.min(1,Math.max(0,(h-87)/48))
 const color='rgb('+[34+6*u+215*v,114+121*u+20*v,151+89*u-22*v].map(Math.round).join(',')+')'
 return p('M'+x+' '+(y-h)+'v'+2*h,'none',color,10)
 })}
 ${many(22,i=>{
 const t=(i*.279+a/Math.PI) % 1,x=(i*483+120)%1270,y=557-474*t,r=(5+9*sin(i))*sin(t*Math.PI)
 return `<g opacity="${.78*sin(t*Math.PI)}">${e(x+15*sin(i+4*a),y,Math.abs(r),Math.abs(r),'none',blue,3)}</g>`
 })}
 ${many(3,i=>{
 let t=(a/Math.PI+i/3)%1
 return `<g opacity="${1-t}">${e(602,542,215+t*460,42+t*97,'none',blue,4)}</g>`
 })}
 ${e(607,541,290+15*sin(3*a),53,ink,'#125577',7)}
 <g transform="translate(${12*sin(a)} ${14*sin(3*a)}) rotate(${3.8*sin(2*a)} 640 460)">
 ${p('M574 339Q483 425 386 346C346 310 352 426 397 483C478 612 792 597 818 456Q838 373 753 340Z','url(#duck)',ink,10)}
 ${p('M387 455C499 562 749 566 808 419C832 568 502 639 387 455','#f69912')}
 <g transform="rotate(${6*sin(3*a+.3)} 585 441)">
 ${p('M599 427C554 389 505 446 437 405Q430 435 464 458Q448 460 459 473C493 520 611 530 626 461',gold,'#ed8d19',8)}
 ${p('M455 422Q484 437 542 423','none',white,9)}
 </g>
 <g transform="rotate(${5*sin(3*a+1)-5*talk} 693 365)">
 ${e(816,251,50,73,'url(#ear)',ink,11)}
 ${p('M541 239C508 18 830 5 833 234','none',ink,55)}
 ${p('M541 239C508 18 830 5 833 234','none',blue,32)}
 ${p('M553 233C514 44 813 10 827 234','none','#2274a0',16)}
 ${p('M566 355C487 248 568 113 665 124Q646 95 691 107L711 121C851 123 905 336 767 388Q652 434 566 355Z','url(#duck)',ink,10)}
 ${p('M602 368Q730 417 811 346Q728 435 602 368','#f09a0c')}
 ${p('M746 154Q788 165 807 205','none',white,14)}
 ${e(696,301,25,14,'#ff9943')}
 <g transform="translate(749 255) scale(1 ${blink})">
 ${e(0,0,24,32,ink)}${e(7,-12,9,10,white)}${e(-8,8,4,4,white)}
 </g>
 <g transform="translate(0 ${-9*talk})">${p('M720 209Q734 193 750 201','none',ink,8)}</g>
 ${p('M760 311L875 309L'+(873-5*talk)+' '+(311+40*talk)+'L800 329Z',ink)}
 <g transform="rotate(${talk*20} 762 314)">
 ${p('M757 308Q793 399 891 338Q910 320 893 305Z','#fe5924',ink,9)}
 ${p('M760 308Q811 368 897 307',ink)}
 </g>
 ${p('M753 307C785 300 783 271 821 283C863 298 894 260 919 279C944 304 822 352 753 307Z','url(#bill)',ink,9)}
 ${p('M849 298L883 291','none','#ffc072',7)}
 ${e(813,296,7,4,'#c13d17')}
 ${p('M561 270Q561 402 703 393','none',ink,19)}
 ${p('M561 270Q561 402 703 393','none','#4e9bb8',7)}
 <g transform="rotate(-8 701 392)">
 ${p('M680 392H728','none',ink,49)}
 ${p('M687 385H719','none','#315886',14)}
 ${e(732,390,6,9,blue)}</g>
 ${e(578,268,69,87,ink)}
 ${e(556,264,66,79,'url(#ear)',ink,9)}
 ${e(550,262,47,58,ink,blue,7)}
 ${many(5,i=>p('M'+(530+i*10)+' '+(262-(3+i%2*6+10*talk))+'v'+2*(3+i%2*6+10*talk),'none',white,5))}
 </g></g>
 ${many(5,i=>{
 const y=551+i*21,x=590+55*cos(i*4+3*a),w=210-i*37
 return p('M'+(x-w)+' '+y+'q'+w/2+' -10 '+w+' 0t'+w+' 0','none',i%2?'#1583ab':blue,9-i)
 })}
 </svg>`
}
module.exports.colors=[ink,blue,gold,white]
module.exports.alt='A yellow rubber duck chats into a headset microphone, bobbing on blue ripples between dancing sound waves.'
