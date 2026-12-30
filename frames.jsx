import React from "react";
const clamp=x=>Math.min(1,Math.max(0,x));
const arc=x=>4*clamp(x)*(1-clamp(x));
const paper="#F6F2E9", ink="#191915", yellow="#FFDE36";
export function ChapterFrame({part,title,f}){
 
 const u=clamp(f/8),v=clamp((f-8)/6),z=clamp((f-14)/4);
 const x=670+310*u+271*v+118*z;
 const y=381-159*arc(u)-100*arc(v)-39*arc(z);
 return <svg viewBox="0 0 1920 1080" width="100%" height="100%" fill={ink}><rect width="1920" height="1080" fill={paper}/>
 <text x="894" y="617" textAnchor="end" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="161">Part {part}</text>
 {Array.from(title).map((c,i)=>{
 const age=f-7-i*6;
 return <text key={i} x={1038+225*i} y={618+9*arc(age/4)} textAnchor="middle" fontFamily="PingFang SC, sans-serif" fontWeight="600" fontSize="205" stroke={ink} strokeWidth="2" fill={age>=0?ink:"none"}>{c}</text>
 })}
 <circle cx={x} cy={y} r="24" fill={yellow} stroke={ink} strokeWidth="4"/>
 </svg>
}
export function MotionFrame({frame}){
 const f=frame%200, reverse=f>=190;
 const fg=reverse?"black":"white";
 const stops=[[39,412,-72,0],[58,530,267,230],[71,627,267,410],[84,689,267,570],[97,762,267,740],[110,866,267,915],[153,414,362,1440],[162,414,346,1440],[169,414,362,1440]];
 const j=Math.max(1,stops.findIndex(s=>s[0]>=Math.min(f,169)));
 const [a,x,y,r]=stops[j-1], [b,X,Y,R]=stops[j], t=clamp((f-a)/(b-a));
 const pos=x+(X-x)*t, h=y+(Y-y)*t-arc(t)*(j===6?230:j<6?76:0);
 const letters=<g fontFamily="Arial Black,Arial,sans-serif" fontWeight="1000" fontSize="127" textAnchor="middle" strokeLinejoin="round">
 {Array.from("OTION").map((c,i)=><text key={i} transform={`translate(${stops[i+1][1]} 409) scale(${[1,.95,.72,1,.91][i]} 1.10)`} opacity={clamp((f-23-4*i)/5)} fill={f>=stops[i+1][0]?fg:"none"} stroke={fg} strokeWidth={f>=stops[i+1][0]?2:1}>{c}</text>)}
 <text y="45" transform={`translate(${pos} ${h}) rotate(${r+(R-r)*t}) scale(${.56+.42*clamp((f-110)/43)} ${.56+.54*clamp((f-110)/43)})`} fill={fg} stroke={fg} strokeWidth="2">M</text>
 </g>;
 return <svg viewBox="0 0 1280 720" width="100%" height="100%"><rect width="1280" height="720" fill={reverse?"white":"black"}/>
 <defs><linearGradient id="fade" x2="0%" y2="100%"><stop stopColor="white" stopOpacity=".34"/><stop offset="1" stopColor="white" stopOpacity="0"/></linearGradient><mask id="reflection"><rect x="0" y="410" width="1280" height="96" fill="url(#fade)"/></mask></defs>
 <line x1={-580+1004*clamp(f/22)} x2={424*clamp(f/22)} y1="407" y2="407" stroke="white" strokeWidth="2" opacity={clamp((31-f)/6)}/>
 {letters}{!reverse&&<g mask="url(#reflection)"><g transform="translate(0 820) scale(1 -1)">{letters}</g></g>}
 </svg>
}
