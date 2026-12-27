const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const load=k=>JSON.parse(localStorage.getItem(k)||'[]'), save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let resellers=load('ritam_resellers'), keys=load('ritam_keys'), activities=load('ritam_activity');
function log(msg){activities.unshift({msg,time:new Date().toLocaleString()});activities=activities.slice(0,40);save('ritam_activity',activities);renderActivity()}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function navigate(page){$$('.page').forEach(p=>p.classList.toggle('active',p.id===page));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));const label=({dashboard:'Dashboard',resellers:'Resellers',keys:'Access Keys',activity:'Activity Log',settings:'Settings'})[page];$('#crumb').textContent=label;$('#pageTitle').textContent=label;$('#sidebar').classList.remove('open');}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.page)));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.go)));
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
$('#today').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function render(){ $('#statResellers').textContent=resellers.length;$('#statKeys').textContent=keys.length;$('#statCredits').textContent=resellers.reduce((n,r)=>n+Number(r.credits),0);renderResellers();renderKeys();renderActivity()}
function renderResellers(){const body=$('#resellerRows');body.innerHTML=resellers.map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.login)}</td><td>${r.credits}</td><td>${esc(r.validity)}</td><td><span class="badge">ACTIVE</span></td></tr>`).join('');$('#resellerEmpty').style.display=resellers.length?'none':'block'}
function renderKeys(){const body=$('#keyRows');body.innerHTML=keys.map(k=>`<tr><td><code>${k.key}</code></td><td>${k.created}</td><td><span class="badge">ACTIVE</span></td><td><button class="copy-btn" data-copy="${k.key}">Copy</button></td></tr>`).join('');$('#keyEmpty').style.display=keys.length?'none':'block';$$('[data-copy]').forEach(b=>b.onclick=()=>{navigator.clipboard?.writeText(b.dataset.copy);toast('Key copied')})}
function renderActivity(){const rows=activities.slice(0,5).map(a=>`<div class="activity-row"><div class="activity-icon">✓</div><div>${esc(a.msg)}<small>${esc(a.time)}</small></div></div>`).join('');$('#recentActivity').innerHTML=rows||'<div class="empty">No activity yet. Try a quick action.</div>';$('#allActivity').innerHTML=activities.map(a=>`<div class="activity-row"><div class="activity-icon">✓</div><div>${esc(a.msg)}<small>${esc(a.time)}</small></div></div>`).join('')||'<div class="empty">No activity yet.</div>'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openModal(){$('#modal').classList.add('show')}function closeModal(){$('#modal').classList.remove('show')}
$('#addResellerBtn').onclick=openModal;$('#closeModal').onclick=closeModal;$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
$('#resellerForm').onsubmit=e=>{e.preventDefault();const r={name:$('#rName').value.trim(),login:$('#rLogin').value.trim(),credits:Number($('#rCredits').value),validity:$('#rValidity').value};if(resellers.some(x=>x.login.toLowerCase()===r.login.toLowerCase()))return toast('That Login ID already exists');resellers.unshift(r);save('ritam_resellers',resellers);log('Added reseller '+r.login);e.target.reset();closeModal();render();toast('Reseller registered')};
function addKey(key, label){key=String(key).trim().toUpperCase();if(!/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(key))return toast('Use only letters, numbers and hyphens');if(keys.some(k=>k.key===key))return toast('This key already exists');keys.unshift({key,created:new Date().toLocaleString()});save('ritam_keys',keys);log(label+' '+key);render();toast('Key added successfully')}
function generate(){const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const part=()=>Array.from(crypto.getRandomValues(new Uint8Array(4))).map(n=>alphabet[n%alphabet.length]).join('');addKey('LEGIT-'+part()+'-'+part(),'Generated random key')}
$('#generateKeyBtn').onclick=generate;$('#addCustomKeyBtn').onclick=()=>{const input=$('#customKeyInput');if(!input.value.trim())return toast('Enter a custom key first');addKey(input.value,'Added custom key');input.value=''};$('#resetBtn').onclick=()=>{if(confirm('Delete all RITAM OP demo data from this browser?')){['ritam_resellers','ritam_keys','ritam_activity'].forEach(k=>localStorage.removeItem(k));resellers=[];keys=[];activities=[];render();toast('Demo data reset')}};
render();
// Browser-only demo sign-in. This is not real authentication.
const LOGIN_CODE='RITAM-ADMIN';
function showPortal(){ $('#loginScreen').style.display='none'; $('#portalApp').hidden=false; }
$('#loginForm').addEventListener('submit',e=>{e.preventDefault();if($('#adminPass').value===LOGIN_CODE){sessionStorage.setItem('ritam_demo_signed_in','yes');showPortal();toast('Signed in to demo portal')}else toast('Incorrect demo passcode')});
$('#logoutBtn').addEventListener('click',()=>{sessionStorage.removeItem('ritam_demo_signed_in');$('#portalApp').hidden=true;$('#loginScreen').style.display='grid';$('#adminPass').value=''});
if(sessionStorage.getItem('ritam_demo_signed_in')==='yes')showPortal();
