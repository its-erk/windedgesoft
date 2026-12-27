// Use each demo's existing routes so visitors can explore freely between stops.
(() => {
  const velora = document.documentElement.classList.contains('velora-workspace');
  const stops = velora ? [
    ['dashboard','Check the outstanding balance and monthly collections.'],
    ['invoice/1048','Record a sample payment for Acacia Studio.'],
    ['receipts','Look for receipt RC-1048 after recording the payment.'],
    ['reports','Expand the monthly breakdown to compare December with November.']
  ] : [
    ['dashboard','Find the service marked unavailable.'],
    ['monitors/pay','Inspect the latest timeout and the earlier response times.'],
    ['ssl','Find the help centre certificate that expires in 14 days.'],
    ['hosting','Check which hosting plan needs renewing first.']
  ];
  const panel = document.createElement('aside');
  panel.className = 'tour';
  panel.setAttribute('aria-label','Guided tour');
  panel.innerHTML = '<span aria-live="polite"></span><button type="button" class="advance">Guided tour</button><button class="end" aria-label="End tour" hidden>×</button>';
  document.body.append(panel);
  const message = panel.querySelector('span');
  const next = panel.querySelector('.advance');
  const end = panel.querySelector('.end');
  let index = -1;
  function step(i) {
    index = i === stops.length ? -1 : i;
    const stop = stops[index];
    message.textContent = stop ? (index+1)+' / '+stops.length+' · '+stop[1] : '';
    next.textContent = !stop ? 'Guided tour' : index === stops.length-1 ? 'Finish' : 'Next →';
    end.hidden = !stop;
    if (stop) location.hash = stop[0];
    next.focus({preventScroll:true});
  }
  next.onclick = () => step(index+1);
  end.onclick = () => step(-1);
  document.addEventListener('keydown',e => {
    if(e.key==='Escape' && index>=0) step(-1);
  });
})();
