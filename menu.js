/* Dietitian menu: paste or import a menu, the app shows today's meals and logs them in one tap. Local only (wa_menu_v1). */
(function(){
var K='wa_menu_v1',en=window.I18N&&I18N.lang==='en';
function L(a,e){return en?e:a}
var T={h:L('قائمة الأخصائي','Dietitian menu'),
 sub:L('الصق قائمة طعامك من أخصائي التغذية ليتبعها التطبيق. تبقى على هذا الجهاز فقط.','Paste the menu from your dietitian and the app will follow it. It stays on this device only.'),
 fmt:L('كل سطر: الوجبة | الوصف | السعرات | البروتين. لتخصيص يوم اكتب اسمه في سطر وحده (مثال: السبت:). بدون أيام تُطبّق القائمة على كل الأيام.','One line per meal: meal | description | kcal | protein. For a specific day, put the day name on its own line (e.g. Sat:). Without days the menu applies to every day.'),
 ph:L('الفطور | بيض مسلوق 2 + خبز أسمر | 320 | 20\nالغداء | صدر دجاج مشوي + رز | 550 | 45\nالعشاء | زبادي + خيار | 180 | 15','Breakfast | 2 boiled eggs + brown bread | 320 | 20\nLunch | grilled chicken + rice | 550 | 45\nDinner | yogurt + cucumber | 180 | 15'),
 save:L('حفظ القائمة','Save menu'),edit:L('تعديل القائمة','Edit menu'),del:L('حذف القائمة','Delete menu'),file:L('استيراد ملف نصي','Import text file'),
 today:L('قائمة اليوم','Today\'s menu'),ate:L('أكلتها','Ate it'),done:L('تم','Done'),none:L('لا توجد وجبات لهذا اليوم في القائمة.','No meals for today in the menu.'),
 empty:L('لم تضف قائمة بعد.','No menu yet.'),bad:L('لم أفهم أي سطر. تأكد من الشكل: الوجبة | الوصف | السعرات | البروتين','No valid line found. Use: meal | description | kcal | protein'),
 saved:L('تم حفظ القائمة','Menu saved'),conf:L('حذف القائمة من هذا الجهاز؟','Delete the menu from this device?'),
 total:L('مجموع اليوم','Day total'),note:L('القائمة من أخصائيك، والتطبيق ينظّمها فقط وليس بديلاً عن نصيحته.','The menu comes from your dietitian; the app only organizes it and does not replace their advice.')};
var DN={'الأحد':0,'الاحد':0,'sun':0,'sunday':0,'الاثنين':1,'الإثنين':1,'mon':1,'monday':1,'الثلاثاء':2,'tue':2,'tuesday':2,'الأربعاء':3,'الاربعاء':3,'wed':3,'wednesday':3,'الخميس':4,'thu':4,'thursday':4,'الجمعة':5,'fri':5,'friday':5,'السبت':6,'sat':6,'saturday':6};
function ld(){try{return JSON.parse(localStorage.getItem(K)||'null')||{}}catch(e){return{}}}
function sv(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dk(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function toast(t){var e=document.getElementById('toast');if(e){e.textContent=t;e.hidden=false;setTimeout(function(){e.hidden=true},2200)}}
function num(s){s=String(s||'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06f0-\u06f9]/g,function(c){return c.charCodeAt(0)-1776});var m=s.match(/\d+(\.\d+)?/);return m?Math.round(+m[0]):0}
function parse(txt){
  var days={},cur='all',any=false;
  String(txt||'').split(/\r?\n/).forEach(function(line){
    line=line.trim();if(!line)return;
    var h=line.replace(/[:：]+$/,'').trim().toLowerCase();
    if(DN[h]!==undefined&&line.indexOf('|')<0&&!/\d/.test(line)){cur=DN[h];return}
    var p=line.split(/\s*[|،;\t]\s*/);if(p.length<2)return;
    var name=p[0],desc=p[1],kc=num(p[2]),pr=num(p[3]);
    if(p.length===2||(!kc&&!pr&&p.length<3)){desc=p[1];}
    var m={n:name.slice(0,40),d:String(desc||'').slice(0,120),k:kc,p:pr};
    (days[cur]=days[cur]||[]).push(m);any=true});
  return any?days:null}
function todayList(d){var dw=new Date().getDay();var a=(d.days&&d.days[dw]);if(a&&a.length)return a;return (d.days&&d.days.all)||[]}
function eatenToday(d){return (d.eaten&&d.eaten[dk(new Date())])||[]}
function card(){
  var d=ld(),h='<div class="spread"><h3 style="font-size:18px;margin:0">'+T.h+'</h3></div>';
  if(!d.days){return h+'<p class="note" style="margin-top:4px">'+T.sub+'</p><button class="btn btn-acc btn-wide" id="mnEdit" style="margin-top:8px">'+T.edit.replace(T.edit,L('إضافة قائمة','Add menu'))+'</button>'}
  var list=todayList(d),ate=eatenToday(d),k=0,p=0;
  h+='<p class="lbl" style="margin-top:4px">'+T.today+'</p>';
  if(!list.length)h+='<p class="note">'+T.none+'</p>';
  list.forEach(function(m,i){var done=ate.indexOf(i)>=0;k+=m.k;p+=m.p;
    h+='<div class="ibrow" style="align-items:center;gap:8px"><span style="flex:1"><b>'+esc(m.n)+'</b><br><span class="note">'+esc(m.d)+(m.k?' · '+m.k+' '+L('سعرة','kcal'):'')+(m.p?' · '+m.p+' '+L('جم بروتين','g protein'):'')+'</span></span><button class="btn'+(done?'':' btn-acc')+'" data-mn="'+i+'"'+(done?' disabled':'')+' style="padding:6px 10px">'+(done?T.done:T.ate)+'</button></div>'});
  if(list.length)h+='<p class="note" style="margin-top:6px">'+T.total+': '+k+' '+L('سعرة','kcal')+' · '+p+' '+L('جم بروتين','g protein')+'</p>';
  h+='<div class="row" style="gap:8px;margin-top:8px"><button class="btn" id="mnEdit" style="flex:1">'+T.edit+'</button><button class="btn" id="mnDel" style="flex:1">'+T.del+'</button></div><p class="note" style="margin-top:6px">'+T.note+'</p>';
  return h}
function render(){var el=document.getElementById('menuCard');if(el){el.innerHTML=card();wire()}}
function toText(d){var out=[];function dump(a){a.forEach(function(m){out.push([m.n,m.d,m.k||'',m.p||''].join(' | '))})}
  if(d.days.all)dump(d.days.all);var names=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  for(var i=0;i<7;i++)if(d.days[i]){out.push(names[i]+':');dump(d.days[i])}return out.join('\n')}
function openEdit(){
  var s=document.getElementById('sheetIn');if(!s)return;var d=ld();
  s.innerHTML='<h2>'+T.h+'</h2><p class="note">'+T.fmt+'</p><textarea class="inp" id="mnTx" rows="9" style="width:100%;min-height:170px;direction:rtl" placeholder="'+esc(T.ph)+'">'+esc(d.days?toText(d):'')+'</textarea>'
   +'<input type="file" id="mnFile" accept=".txt,.csv,text/plain,text/csv" style="margin-top:8px;width:100%">'
   +'<button class="btn btn-acc btn-wide" id="mnSave" style="margin-top:10px">'+T.save+'</button><button class="btn btn-ghost btn-wide" id="closeSheet" style="margin-top:8px">'+L('إغلاق','Close')+'</button>';
  document.getElementById('sheet').hidden=false;
  document.getElementById('mnFile').onchange=function(e){var f=e.target.files&&e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){document.getElementById('mnTx').value=String(r.result||'').slice(0,20000)};r.readAsText(f)};
  document.getElementById('mnSave').onclick=function(){var p=parse(document.getElementById('mnTx').value);if(!p){toast(T.bad);return}var d=ld();d.days=p;d.eaten=d.eaten||{};sv(d);document.getElementById('sheet').hidden=true;render();toast(T.saved)}}
function wire(){
  var e=document.getElementById('mnEdit');if(e)e.onclick=openEdit;
  var x=document.getElementById('mnDel');if(x)x.onclick=function(){if(confirm(T.conf)){try{localStorage.removeItem(K)}catch(e){}render()}};
  [].forEach.call(document.querySelectorAll('#menuCard [data-mn]'),function(b){b.onclick=function(){
    var d=ld(),i=+b.getAttribute('data-mn'),list=todayList(d),m=list[i];if(!m)return;
    var ate=eatenToday(d);if(ate.indexOf(i)>=0)return;
    if(window.waApp&&waApp.addMeal)waApp.addMeal(m.n+(m.d?' - '+m.d:''),m.k,m.p);
    d.eaten=d.eaten||{};var k=dk(new Date());d.eaten[k]=ate.concat([i]);var ks=Object.keys(d.eaten).sort();while(ks.length>30)delete d.eaten[ks.shift()];
    sv(d);render()}})}
function mount(){
  var fv=document.getElementById('v-food');if(!fv)return;
  if(!document.getElementById('menuCard')){var c=document.createElement('div');c.className='card';c.id='menuCard';c.style.marginTop='10px';var ref=document.getElementById('eaten');fv.insertBefore(c,ref||fv.lastChild)}
  render();document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tab'))setTimeout(render,80)})}
mount();
})();
