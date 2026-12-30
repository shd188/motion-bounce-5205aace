import React from "react";
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from "remotion";
import {ChapterFrame,MotionFrame} from "./frames";
function Motion(){return <AbsoluteFill><MotionFrame frame={useCurrentFrame()}/></AbsoluteFill>}
function Chapter(props){return <AbsoluteFill><ChapterFrame {...props} f={useCurrentFrame()}/></AbsoluteFill>}
const Root=()=> <><Composition id="Motion" component={Motion} width={1280} height={720} fps={30} durationInFrames={486}/>
 {["输入","执行","输出"].map((title,i)=><Composition key={title} id={"Part"+(i+1)} component={Chapter} width={3840} height={2160} fps={25} durationInFrames={30} defaultProps={{part:i+1,title}}/>)}</>;
registerRoot(Root);
