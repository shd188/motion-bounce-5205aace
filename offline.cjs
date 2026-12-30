const {transformSync}=require("esbuild");
const fs=require("node:fs"), React=require("react"),{renderToStaticMarkup}=require("react-dom/server");
const {Resvg}=require("@resvg/resvg-js");
const {spawn}=require("node:child_process");
const {once}=require("node:events");
const frames={};
const code=transformSync(fs.readFileSync("frames.jsx","utf8"),{loader:"jsx",format:"cjs"}).code;
new Function("require","module",code)(require,frames);
const {MotionFrame,ChapterFrame}=frames.exports;
async function render(i){
 const w=i?3840:1280,h=i?2160:720,id=i?"Part"+i:"Motion";
 const enc=spawn("ffmpeg",["-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgba","-s",w+"x"+h,"-r",i?"25":"30","-i","-","-vf","scale=out_color_matrix=bt709,format=yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:v","libx264","-crf","13","-preset","veryfast","-bf","0","-video_track_timescale",i?"25000":"30000","out/"+id+".mp4"],{stdio:["pipe","inherit","inherit"]});
 const done=once(enc,"close");
 for(let f=0; f<(i?30:486);f++){
 const el=React.createElement(i?ChapterFrame:MotionFrame,{frame:f,f,part:i,title:["","输入","执行","输出"][i]});
 const svg=renderToStaticMarkup(el).replace('width="100%" height="100%"','xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"');
 const pixels=new Resvg(svg,{font:{loadSystemFonts:!process.env.MOTION_FONT,fontFiles:[process.env.CJK,process.env.MOTION_FONT].filter(Boolean),defaultFontFamily:"Arial"}}).render().pixels;
 if(!enc.stdin.write(pixels))await once(enc.stdin,"drain");
 }
 enc.stdin.end();if((await done)[0]!==0)throw Error(id);
 console.log(id,"complete");
}
fs.mkdirSync("out",{recursive:true});
(async()=>{for(const i of (process.argv.includes("--motion-only")?[0]:[1,2,3,0])) await render(i)})();
