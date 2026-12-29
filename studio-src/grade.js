// The final pass uses the actual camera depth and a fixed sampling pattern.
// It runs identically during playback, scrubbing and frame-stepped export.
function filmGrade(gl){
 const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:gl.capabilities.isWebGL2?2:0});
 const uniforms={
  frame:{value:target.texture},depth:{value:target.depthTexture},texel:{value:new T.Vector2()},
  clip:{value:new T.Vector2()},strength:{value:1},dusk:{value:0},transition:{value:0}
 };
 const shader=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
   varying vec2 uv0;
   uniform sampler2D frame,depth;
   uniform vec2 texel,clip;
   uniform float strength,dusk,transition;
   float rangeAt(vec2 p){
    float d=texture2D(depth,p).x;
    return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
   }
   void main(){
    vec2 uv=uv0;
    vec3 col=texture2D(frame,uv).rgb;
    float z=rangeAt(uv);
    vec2 dir=vec2(.866,.5);
    float radius=clamp(76./z,.006,.061);
    vec2 stepUV=radius*vec2(texel.x/texel.y,1.);
    float sum=0.;
    vec3 halo=vec3(0.);
    for(int i=0;i<8;i++){
     float t=(float(i)+1.)*.125;
     vec2 delta=stepUV*dir*t;
     float a=z-rangeAt(uv+delta), b=z-rangeAt(uv-delta);
     // Opposing sample pairs suppress self-shadow on sloping planes.
     float gap=max(5.,z*.0016);
     float c=smoothstep(gap,4.*gap,a+b);
     sum+=c*(1.-smoothstep(42.,330.,max(a,b)));
     vec3 bright=texture2D(frame,uv+dir*t*.031*vec2(texel.x/texel.y,1.)).rgb;
     halo+=max(bright-.68,vec3(0.));
     dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    col*=1.-min(.57,sum*.085);
    col+=halo*.058*strength;
    vec2 v=uv-.5;
    col*=1.035-.54*dot(v,v)*strength;
    col*=mix(vec3(1.),vec3(1.08,.963,.835),dusk);
    col=mix(col, col*(1.23*col+.24)/(col*(1.24*col+.26)+.042),.29*strength);
    col=mix(col,vec3(dot(col,vec3(.25,.65,.1))),.038*strength);
    col+=vec3(.003,.004,.005);
    col=mix(col, max(vec3(0.),col*1.12-.023),strength);
    if(transition>.001){
     vec2 streak=transition*vec2(.071,.006);
     vec3 blur=vec3(0.);
     for(int j=-12;j<=12;j++)blur+=texture2D(frame,uv+streak*(float(j)/12.)).rgb;
     col=mix(col,blur/25.,min(.93,sqrt(transition)));
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }
  `});
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),shader);stage.add(plane);
 return {
  draw(scene,cam,isPlan,dusk,transition){
   const {width:w,height:h}=gl.domElement;
   if(target.width!==w||target.height!==h)target.setSize(w,h);
   uniforms.texel.value.set(1/w,1/h);uniforms.clip.value.set(cam.near,cam.far);
   uniforms.strength.value=isPlan?.18:1;uniforms.dusk.value=dusk;uniforms.transition.value=transition;
   gl.setRenderTarget(target);
   try{gl.render(scene,cam)}finally{gl.setRenderTarget(null)}
   gl.render(stage,camera)
  },
  dispose(){target.dispose();shader.dispose();plane.geometry.dispose()}
 }
}
