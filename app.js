// M CHAT — Local demo: no login, no phone, no Firebase, no server required.
const $ = id => document.getElementById(id);
let currentProfile = { displayName: 'ضيف M CHAT', photoURL: '' };
let activeChatId = null;
let chats = [
  { id:'demo-1', name:'سارة', lastMessage:'أهلاً! عامل إيه؟', messages:[{text:'أهلاً بيك في M CHAT 💙',mine:false,time:'٣:١٠ م'},{text:'التصميم الزجاجي شكله جميل!',mine:false,time:'٣:١١ م'}] },
  { id:'demo-2', name:'أحمد', lastMessage:'تمام، نجرب التطبيق', messages:[{text:'جاهز نجرب النسخة الجديدة؟',mine:false,time:'٢:٤٥ م'},{text:'يلا بينا 🚀',mine:true,time:'٢:٤٦ م'}] },
  { id:'demo-3', name:'M CHAT Team', lastMessage:'دي محادثة تجريبية محلية', messages:[{text:'كل الرسائل هنا محفوظة على نفس الجهاز فقط.',mine:false,time:'١:٢٠ م'}] }
];
const timeNow = () => new Date().toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
function setAvatar(el,url,fallback='M') { if(!el)return; el.innerHTML=''; if(url){const img=document.createElement('img');img.src=url;img.alt='صورة شخصية';img.className='avatar-image';el.appendChild(img)}else el.textContent=fallback; }
function showMyPhoto(url){const img=$('myAvatarImage'),fallback=$('myAvatarFallback');if(url){img.src=url;img.classList.remove('hidden');fallback.classList.add('hidden')}else{img.removeAttribute('src');img.classList.add('hidden');fallback.classList.remove('hidden')}setAvatar($('settingsAvatar'),url,'M')}
function renderList(){const filter=$('searchInput').value.trim().toLowerCase(),root=$('chatList');root.innerHTML='';chats.filter(c=>(c.name+' '+c.lastMessage).toLowerCase().includes(filter)).forEach(c=>{const el=document.createElement('div');el.className='chat-item'+(c.id===activeChatId?' active':'');el.innerHTML='<div class="avatar">M</div><div class="chat-meta"><b></b><small></small></div><span class="chat-time">الآن</span>';el.querySelector('b').textContent=c.name;el.querySelector('small').textContent=c.lastMessage;el.onclick=()=>openChat(c.id);root.appendChild(el)})}
function showWelcome(){$('welcome').classList.remove('hidden');$('messages').classList.add('hidden');$('messageForm').classList.add('hidden');$('activeName').textContent='أهلاً بيك في M CHAT';$('activeStatus').textContent='اختار محادثة وابدأ الكلام'}
function openChat(id){const c=chats.find(x=>x.id===id);if(!c)return;activeChatId=id;renderList();$('welcome').classList.add('hidden');$('messages').classList.remove('hidden');$('messageForm').classList.remove('hidden');$('activeName').textContent=c.name;$('activeStatus').textContent='متصل — وضع تجريبي محلي';setAvatar($('activeAvatar'),'','M');const box=$('messages');box.innerHTML='';c.messages.forEach(m=>{const d=document.createElement('div');d.className='message'+(m.mine?' mine':'');const p=document.createElement('p');p.textContent=m.text;const small=document.createElement('small');small.textContent=m.time||'الآن';d.append(p,small);box.appendChild(d)});box.scrollTop=box.scrollHeight}
function enterApp(){ $('myName').textContent=currentProfile.displayName;showMyPhoto(currentProfile.photoURL);$('myFriendCode').textContent='وضع محلي';$('loginDialog')?.close();renderList();showWelcome(); }
$('messageForm').addEventListener('submit',e=>{e.preventDefault();const text=$('messageInput').value.trim(),c=chats.find(x=>x.id===activeChatId);if(!text||!c)return;c.messages.push({text,mine:true,time:timeNow()});c.lastMessage=text;$('messageInput').value='';openChat(c.id)});
$('newChatBtn').onclick=$('welcomeNewBtn').onclick=()=>$('newChatDialog').showModal();
$('newChatForm').addEventListener('submit',e=>{if(e.submitter?.value==='cancel')return;e.preventDefault();const name=$('friendInput').value.trim();if(!name){alert('اكتب اسم المحادثة.');return}const c={id:'local-'+Date.now(),name,messages:[{text:'بدأت محادثة تجريبية جديدة ✨',mine:false,time:timeNow()}],lastMessage:'بدأت المحادثة'};chats.unshift(c);$('friendInput').value='';$('newChatDialog').close();renderList();openChat(c.id)});
$('settingsBtn').onclick=()=>$('settingsDialog').showModal();
$('changeNameBtn').textContent='تغيير الاسم التجريبي';$('changeNameBtn').onclick=()=>{const name=prompt('اكتب الاسم اللي تحب يظهر في التطبيق:',currentProfile.displayName);if(name&&name.trim()){currentProfile.displayName=name.trim().slice(0,24);$('myName').textContent=currentProfile.displayName}};
$('searchInput').addEventListener('input',renderList);
$('emojiBtn').onclick=()=>$('emojiTray').classList.toggle('hidden');
$('emojiTray').onclick=e=>{const t=e.target.textContent.trim();if(t.length<=2){$('messageInput').value+=t;$('messageInput').focus()}$('emojiTray').classList.add('hidden')};
$('profilePhotoBtn').onclick=$('choosePhotoBtn').onclick=()=>$('profilePhotoInput').click();
$('profilePhotoInput').addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/'))return alert('اختار ملف صورة.');if(file.size>5*1024*1024)return alert('حجم الصورة لازم يكون أقل من 5 ميجابايت.');const reader=new FileReader();reader.onload=()=>{currentProfile.photoURL=reader.result;showMyPhoto(reader.result)};reader.readAsDataURL(file)});
$('infoBtn').onclick=()=>alert('M CHAT GLASS — نسخة عرض محلية بدون تسجيل دخول أو قاعدة بيانات. الرسائل تجريبية ومحفوظة في ذاكرة الصفحة فقط.');
$('themeSelect').addEventListener('change',e=>{document.documentElement.dataset.theme=e.target.value;localStorage.setItem('mchat_theme',e.target.value)});
$('glassRange').addEventListener('input',e=>{document.documentElement.style.setProperty('--glass-alpha',Number(e.target.value)/100);localStorage.setItem('mchat_glass',e.target.value)});
$('motionToggle').addEventListener('change',e=>{document.body.classList.toggle('reduce-motion-demo',!e.target.checked);localStorage.setItem('mchat_motion',e.target.checked?'on':'off')});
$('notifyBtn').onclick=async()=>{if(!('Notification'in window))return alert('المتصفح لا يدعم الإشعارات.');const result=await Notification.requestPermission();$('notifyBtn').textContent=result==='granted'?'مفعّلة':'لم يتم التفعيل'};
if(localStorage.getItem('mchat_theme')){$('themeSelect').value=localStorage.getItem('mchat_theme');document.documentElement.dataset.theme=localStorage.getItem('mchat_theme')}
if(localStorage.getItem('mchat_glass')){$('glassRange').value=localStorage.getItem('mchat_glass');document.documentElement.style.setProperty('--glass-alpha',Number($('glassRange').value)/100)}
if(localStorage.getItem('mchat_motion')==='off'){$('motionToggle').checked=false;document.body.classList.add('reduce-motion-demo')}
// Enter straight into the app. No login dialog is shown.
enterApp();
