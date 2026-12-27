// Fictional records. Changes live only in this preview tab.
const invoices = [
  ['1048','Acacia Studio',62000,'Unpaid'],
  ['1047','Dune Works',96000,'Paid'],
  ['1046','Cedar House',24000,'Overdue'],
  ['1045','Kite Creative',68000,'Paid']
];
const money = n => 'KES ' + n.toLocaleString('en-US');
const $ = selector => document.querySelector(selector);
const titles = {dashboard:'Dashboard',invoice:'Invoices',receipts:'Receipts',clients:'Clients',
  reports:'Reports',quotes:'Quotations',overdue:'Overdue invoices'};
function menu(open) {
  document.body.classList.toggle('nav-open',open);
  $('.scrim').hidden = !open;
  $('.nav-toggle').setAttribute('aria-expanded',open);
}
$('.nav-toggle').onclick = () => menu(true);
$('.nav-close').onclick = $('.scrim').onclick = () => menu(false);
$('.theme-toggle').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
};
function table(title,fields,rows) {
  return `<section class="card"><div class="card-head"><h2>${title}</h2></div>
    <div class="scroll"><table class="t"><thead><tr>${fields.map(f=>'<th>'+f+'</th>').join('')}</tr></thead>
    <tbody>${rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table>
    ${rows.length?'':'<p>No overdue invoices.</p>'}</div></section>`;
}
function render() {
  menu(false);
  const [key,id] = location.hash.slice(1).split('/');
  const page = Object.hasOwn(titles,key) ? key : 'dashboard';
  const home = page === 'dashboard';
  $('#location').textContent = titles[page];
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+page));
  $('#overview').hidden = !home;
  $('.revenue-card').hidden = !home && page!=='reports';
  $('.revenue-breakdown').open = page==='reports';
  const paid = invoices.filter(r=>r[3]==='Paid');
  const owing = invoices.filter(r=>r[3]==='Overdue');
  const sum = rows => rows.reduce((n,r)=>n+r[2],0);
  const collected = sum(paid);
  [250000-collected,collected,sum(owing)].forEach((n,i)=>document.querySelectorAll('.metric strong')[i].textContent=money(n));
  // Update the final month using the same scale as the dashboard chart.
  const scale = collected>200000 ? 300000 : 200000;
  const amounts = [48000,97000,72000,128000,108000,collected];
  const points = amounts.map((n,i)=>(50+100*i)+','+(200-200*n/scale)).join(' ');
  $('.revenue-line').setAttribute('points',points);
  $('.revenue-area').setAttribute('points','50,200 '+points+' 550,200');
  document.querySelectorAll('.revenue-axis span').forEach((el,i)=>el.textContent=i===4?'0':(4-i)*scale/4000+'k');
  document.querySelectorAll('.revenue-point').forEach((el,i)=>{
    el.style.top=(100-100*amounts[i]/scale)+'%';
    el.querySelector('strong').textContent=money(amounts[i]);
    el.setAttribute('aria-label',el.textContent.trim());
  });
  $('.revenue-breakdown div:last-child dd').textContent=money(collected);
  const row = invoices.find(r=>r[0]===id);
  const entries = page==='overdue'?owing:invoices;
  const sales = table(home?'Recent invoices':titles[page],['Invoice','Client','Total','Status'],
    entries.map(([no,name,n,state])=>[`<a href="#invoice/${no}">INV-${no}</a>`,name,money(n),`<span class="badge s-${state.toLowerCase()}">${state}</span>`]));
  const payments = table(home?'Recent payments':'Receipts',['Receipt','Client','Amount'],
    paid.map(([no,name,n])=>[`<a href="#invoice/${no}">RC-${no}</a>`,name,money(n)]));
  let content = sales;
  if(home) content = '<div class="two-col">'+sales+payments+'</div>';
  if(page==='reports') content='';
  if(page==='receipts') content=payments;
  if(page==='clients') content=table('Clients',['Name','Invoice','Balance'],invoices.map(([no,name,n,state])=>[name,`<a href="#invoice/${no}">INV-${no}</a>`,money(state==='Paid'?0:n)]));
  if(page==='quotes') content=table('Open quotations',['Quotation','Client','Amount'],invoices.slice(0,3).map(([no,name,n])=>['QT-'+no,name,money(n/2)]));
  if(page==='invoice' && row) content=`<section class="card"><a href="#invoice">← Invoices</a><h1>INV-${row[0]}</h1><p>${row[1]}</p>
    <h2>${money(row[2])}</h2><p>${row[3]}</p>${row[3]==='Paid'?'<a href="#receipts">View receipts</a>':'<button class="btn primary" id="pay">Record sample payment</button>'}</section>`;
  $('#records').innerHTML=content;
  if($('#pay')) $('#pay').onclick=()=>{row[3]='Paid';render();};
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
