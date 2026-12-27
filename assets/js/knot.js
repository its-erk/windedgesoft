// Project a trefoil tube into a mesh of illuminated threads.
(() => {
  const ctx = document.querySelector('#knot').getContext('2d');
  if (!ctx) return;
  const {sin,cos,PI} = Math;
  const center = t => [
    sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -sin(3*t)
  ];
  const rings = [];
  for(let i=0;i<=540;i++){
    const t=i*PI/270;
    const [x,y,z]=center(t);
    const [dx,dy,dz]=center(t+.001).map((v,j)=>v-[x,y,z][j]);
    const angle=Math.atan2(dy,dx);
    const slope=Math.atan2(dz,Math.hypot(dx,dy));
    const ring=[];
    for(let j=0;j<=104;j++){
      const a=j*PI/52;
      const r=.72+.12*cos(t*3);
      const u=x+r*(-sin(angle)*cos(a)-cos(angle)*sin(slope)*sin(a));
      const v=y+r*(cos(angle)*cos(a)-sin(angle)*sin(slope)*sin(a));
      ring.push([750+201*(u*.94+v*.342),795+201*(v*.94-u*.342),z+r*cos(slope)*sin(a)]);
    }
    rings.push(ring);
  }
  const mesh=[];
  for(let i=0;i<540;i++) for(let j=0;j<104;j++){
    const a=rings[i][j], b=rings[i+1][j], c=rings[i+1][j+1], d=rings[i][j+1];
    mesh.push({a,b,c,d,i,j});
  }
  mesh.sort((p,q)=>p.a[2]-q.a[2]);
  for(const {a,b,c,d,i,j} of mesh){
    const light=.5+.5*sin(j*PI/52);
    const hue=191+23*cos(i*PI/90)+9*sin(i*PI/270);
    const glow=29+light*28+a[2]*11;
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]);
    ctx.lineTo(b[0],b[1]);
    ctx.lineTo(c[0],c[1]);
    ctx.lineTo(d[0],d[1]);
    ctx.closePath();
    ctx.fillStyle='hsl('+hue+' 75% '+(5+light*7)+'%)';
    ctx.fill();
    ctx.strokeStyle=ctx.fillStyle;
    ctx.lineWidth=1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]);
    ctx.lineTo(b[0],b[1]);
    ctx.strokeStyle='hsl('+hue+' 95% '+glow+'%)';
    ctx.lineWidth=1.6;
    ctx.stroke();
    if(i%2===0){
      ctx.fillStyle='hsl('+hue+' 100% '+(glow+14)+'%)';
      ctx.fillRect(a[0]-1.6,a[1]-1.6,3.2,3.2);
    }
  }
})();
