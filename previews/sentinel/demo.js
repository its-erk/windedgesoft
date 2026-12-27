// Fixed demonstration data only. No requests are made to the example services.
const services = [
  ['Storefront','shop',182],['Customer portal','portal',245],
  ['Payments API','pay',0],['Help centre','help',142],
  ['Company website','www',198],['Member dashboard','members',303]
];
const changes = [
  ['Payments API became unavailable','4 minutes ago'],
  ['Certificate renewed for shop.example.com','26 minutes ago'],
  ['Member dashboard monitor added','2 hours ago'],
  ['Hosting renewal date updated','Yesterday']
];
const labels = {dashboard:'Dashboard',monitors:'Monitors',ssl:'SSL Certificates',domains:'Domains',hosting:'Hosting'};
const main = document.querySelector('main');
const badge = up => `<span class="badge badge-${up?'success':'danger'}"><span></span>${up?'Operational':'Unavailable'}</span>`;
const metrics = data => '<div class="metrics">'+data.map(([name,value,hint])=>
  `<section class="panel metric"><div class="metric-label">${name}</div><strong>${value}</strong><small>${hint}</small></section>`).join('')+'</div>';
const heading = (name,sub,action='') => `<section class="page-heading"><div><h1>${name}</h1><p>${sub}</p></div>${action}</section>`;
function serviceList() {
  return `<section class="panel"><div class="panel-header"><div><h2>Registered services</h2><p>Latest status · 24h avg. response 214 ms</p></div><a class="text-link" href="#monitors">View all →</a></div>
  <div class="service-list">${services.map(([name,host,ms])=>`<a class="service-row" href="#monitors/${host}">
    <div class="service-icon">◎</div><div class="service-details"><strong>${name}</strong><small>https://${host}.example.com</small></div>
    <div class="service-result">${badge(ms)}<small>${ms?ms+' ms':'Timeout'}</small></div></a>`).join('')}</div></section>`;
}
let stopChart;
function render(){
  stopChart?.();
  const [key,host] = location.hash.slice(1).split('/');
  const page = Object.hasOwn(labels,key)?key:'dashboard';
  const service = services.find(row=>row[1]===host);
  document.querySelector('.topbar-title').textContent=labels[page];
  document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.hash==='#'+page));
  if(page==='dashboard'){
    main.innerHTML=heading('Overview','Your infrastructure workspace at a glance.','<a class="button button-primary" href="#monitors/pay">Review outage</a>')+
    metrics([['Registered services',6,'0 paused'],['Operational',5,'Latest fresh results'],['Unavailable',1,'0 blocked · 0 pending or overdue'],['24h sampled uptime','99.94%','1,728 measured enabled-service checks']])+
    `<div class="dashboard-grid">${serviceList()}<section class="panel"><div class="panel-header"><div><h2>Recent activity</h2><p>Changes to your workspace</p></div></div><div class="activity-list">${changes.map(([event,time])=>`<div class="activity"><span class="activity-dot"></span><div><strong>${event}</strong><small>${time}</small></div></div>`).join('')}</div></section></div>`;
  }else if(page==='monitors' && service){
    const [name,domain,ms]=service;
    main.innerHTML=heading(name,domain+'.example.com','<a class="button button-secondary" href="#monitors">All monitors</a>')+
      metrics([['Latest status',ms?'Up':'Down',ms?'HTTP 200':'Request timed out'],['Last response',ms?ms+' ms':'—','Latest check'],['24h uptime',ms?'100%':'99.65%','288 checks'],['Check interval','5 min','Enabled']])+
      '<section class="panel"><div class="panel-header"><h2>Response time</h2></div><div class="chart-area"><canvas class="response-chart" aria-label="Sample response times in milliseconds" data-gap-seconds="600"></canvas></div></section>';
    const canvas=main.querySelector('canvas');
    canvas.dataset.series=JSON.stringify(Array.from({length:36},(_,i)=>({
      t:1700000000+i*300,label:(9+Math.floor(i/12))+':'+String(i%12*5).padStart(2,'0'),
      ms:i===35?ms||null:Math.round((ms||260)+38*Math.sin(i*4)+22*Math.cos(i*3)+(i===24?121:0))
    })));
    stopChart=drawResponse(canvas);
  }else if(page==='monitors'){
    main.innerHTML=heading('Monitors','Select a service to inspect its response times.')+serviceList();
  }else{
    const records={
      ssl:services.map(([,domain],i)=>[domain+'.example.com','Example CA',[90,52,32,14,68,59][i],domain]),
      domains:[['example.com','Example Registrar',89,'www']],
      hosting:[['Web hosting','Example Cloud',19,'shop'],['API hosting','Example Cloud',74,'pay']]
    };
    main.innerHTML=heading(labels[page],'Select a record to open its service monitor.')+
      `<section class="panel"><div class="table-scroll"><table class="infrastructure-table"><thead><tr><th>Service</th><th>${page==='ssl'?'Issuer':'Provider'}</th><th>Expires in</th></tr></thead><tbody>${records[page].map(([item,provider,days,key])=>`<tr><td><a class="service-name" href="#monitors/${key}">${item}</a></td><td>${provider}</td><td><span class="badge badge-${days<30?'pending':'success'}">${days} days</span></td></tr>`).join('')}</tbody></table></div></section>`;
  }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
