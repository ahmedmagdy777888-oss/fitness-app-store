/* Optional cycle tracker: women's mode only, consent first, local only (wa_cycle_v1). General wellness info, not medical advice, not contraception. */
(function(){
try{if(localStorage.getItem('wa_sex')!=='female')return}catch(e){return}
var K='wa_cycle_v1';
function ld(){try{return JSON.parse(localStorage.getItem(K)||'null')||{}}catch(e){return{}}}
function sv(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function dk(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function pd(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function days(a,b){return Math.round((b-a)/864e5)}
function toast(t){var e=document.getElementById('toast');if(e){e.textContent=t;e.hidden=false;setTimeout(function(){e.hidden=true},2200)}}
function preg(){try{var p=JSON.parse(localStorage.getItem('wa_preg_v1')||'null');return !!(p&&p.consent)}catch(e){return false}}
function info(d){
  if(!d.start)return null;var today=new Date();today=new Date(today.getFullYear(),today.getMonth(),today.getDate());
  var len=+d.len||28,pl=+d.pl||5,st=pd(d.start),n=days(st,today);if(n<0)return null;
  var day=(n%len)+1,next=new Date(st.getTime()+Math.floor(n/len+1)*len*864e5);
  var ph,tip;
  if(day<=pl){ph='الدورة';tip='الطاقة قد تكون أقل. اختاري جهداً مريحاً: مشي وتمدد ويوغا خفيفة، وخففي الأوزان إن شعرتِ بتعب أو ألم. اشربي ماء كثيراً.'}
  else if(day<=Math.round(len/2)-2){ph='بعد الدورة';tip='غالباً تتحسن الطاقة. وقت جيد لتمارين القوة وزيادة الأوزان تدريجياً.'}
  else if(day<=Math.round(len/2)+2){ph='منتصف الدورة';tip='طاقة جيدة عادة. انتبهي للإحماء الجيد وللركب أثناء القفز والتغيير المفاجئ للاتجاه.'}
  else{ph='قبل الدورة';tip='قد تظهر عوارض مثل التعب والانتفاخ وتقلب المزاج. خففي الشدة إن لزم، وحافظي على النوم والبروتين والماء.'}
  return{day:day,ph:ph,tip:tip,next:next,len:len,left:days(today,next)}}
function card(){
  var d=ld(),h='<h3 style="font-size:20px">الدورة الشهرية</h3>';
  if(preg())h+='<p class="note">قسم الحمل مفعّل، فهذا القسم لا يعرض توقعات.</p>';
  if(!d.consent){return h+'<p class="note" style="margin-top:2px">اختياري. تتبع بسيط لموعد دورتك مع نصائح تدريب عامة. بياناتك على هذا الجهاز فقط.</p><label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" id="cyCons" style="margin-top:4px"><span>أوافق على حفظ بيانات الدورة على هذا الجهاز فقط (لا تدخل في النسخ السحابية).</span></label><button class="btn btn-acc btn-wide" id="cyGo" style="margin-top:10px">متابعة</button>'}
  var i=info(d);
  if(i&&!preg()){h+='<div class="spread" style="margin-top:6px"><span class="lbl">اليوم '+i.day+' من '+i.len+' · '+i.ph+'</span><b class="num">'+(i.left<=0?'اليوم':'بعد '+i.left+' يوم')+'</b></div><p class="note" style="margin-top:4px">الدورة القادمة تقريباً: '+dk(i.next)+' (تقدير فقط، وليست وسيلة لمنع الحمل).</p><p class="note">'+i.tip+'</p>'}
  h+='<div class="srow"><span class="lbl">أول يوم من آخر دورة</span><input class="inp num" id="cyStart" type="date" value="'+(d.start||'')+'"></div>'
   +'<div class="srow"><span class="lbl">طول الدورة (أيام)</span><input class="inp num" id="cyLen" type="number" min="21" max="40" inputmode="numeric" value="'+(d.len||28)+'"></div>'
   +'<div class="srow"><span class="lbl">مدة النزول (أيام)</span><input class="inp num" id="cyPl" type="number" min="2" max="10" inputmode="numeric" value="'+(d.pl||5)+'"></div>'
   +'<button class="btn btn-acc btn-wide" id="cySave" style="margin-top:8px">حفظ</button>'
   +'<p class="note" style="margin-top:6px">راجعي طبيبتك إذا كانت الدورة غائبة 3 أشهر أو أكثر، أو غزيرة جداً، أو ألمها شديد، أو أقل من 21 أو أكثر من 40 يوماً. معلومات عامة وليست تشخيصاً.</p>'
   +'<div class="spread" style="margin-top:6px"><span></span><button class="btn" id="cyDel" style="font-size:12px">حذف بيانات الدورة</button></div>';
  return h}
function render(){var el=document.getElementById('cycleCard');if(el){el.innerHTML=card();wire()}}
function wire(){
  var g=document.getElementById('cyGo');if(g)g.onclick=function(){if(!document.getElementById('cyCons').checked)return;var d=ld();d.consent=Date.now();sv(d);render()};
  var s=document.getElementById('cySave');if(s)s.onclick=function(){var v=document.getElementById('cyStart').value,l=+document.getElementById('cyLen').value,p=+document.getElementById('cyPl').value;if(!v||!(l>=21&&l<=40)||!(p>=2&&p<=10)){toast('راجعي الأرقام');return}var d=ld();d.start=v;d.len=l;d.pl=p;sv(d);render();toast('تم الحفظ')};
  var x=document.getElementById('cyDel');if(x)x.onclick=function(){if(confirm('حذف بيانات الدورة من هذا الجهاز؟')){try{localStorage.removeItem(K)}catch(e){}render()}}}
function mount(){var pv=document.getElementById('v-prog');if(!pv)return;if(!document.getElementById('cycleCard')){var c=document.createElement('div');c.className='card';c.id='cycleCard';var ref=document.getElementById('inbodyWrap');pv.insertBefore(c,ref||pv.lastChild)}render()}
mount();
})();
