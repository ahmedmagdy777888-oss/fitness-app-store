/* Pregnancy section: opt-in, doctor-clearance gate, local only (wa_preg_v1), general information, not medical advice. Shown in women's mode only. */
(function(){
try{if(localStorage.getItem('wa_sex')!=='female')return}catch(e){return}
var K='wa_preg_v1';
function ld(){try{return JSON.parse(localStorage.getItem(K)||'null')||{}}catch(e){return{}}}
function sv(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dk(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function toast(t){var e=document.getElementById('toast');if(e){e.textContent=t;e.hidden=false;setTimeout(function(){e.hidden=true},2200)}}
var STOP=['نزيف مهبلي','دوخة أو شعور بالإغماء','صداع','ألم أو تورم أو احمرار في الساق (الربلة)','انقباضات منتظمة ومؤلمة في الرحم','نزول سائل أو تسربه من المهبل','قلة حركة الجنين','تورم مفاجئ في الوجه أو اليدين أو الكاحلين','ألم في الصدر أو ضيق نفس قبل بدء المجهود','ضعف عضلي غير معتاد'];
var ASK=['نزيف أثناء الحمل','مشيمة منخفضة أو سابقة','ارتفاع ضغط الحمل أو تسمم الحمل','عنق رحم ضعيف أو غُرزة','حمل بتوأم','ولادة مبكرة سابقة أو تهديد بها','أمراض القلب أو الرئة','فقر دم شديد','سكري غير مضبوط'];
var TRI={1:'الثلث الأول: التعب والغثيان شائعان، فاختصري الجلسات عند الحاجة. تجنبي ارتفاع الحرارة (غرفة مكيفة وملابس واسعة وماء كثير).',2:'الثلث الثاني: يتغير توازنك مع كبر البطن. لا تستلقي على الظهر، واختاري تمارين بوضع الوقوف أو الجلوس أو الاستلقاء على الجنب.',3:'الثلث الثالث: خففي الشدة وانتبهي للتوازن وتجنبي تغيير الاتجاه المفاجئ. أي تمرين يسبب ضغطاً على الحوض أو ألماً يتوقف.'};
function plan(tri){
  var h='<p class="lbl" style="margin-top:10px">'+esc(TRI[tri])+'</p>';
  h+='<div class="card" style="margin-top:8px"><b>الأسبوع</b>'
   +'<div class="ibrow"><span>كارديو خفيف إلى متوسط</span><span class="num">حتى 150 دقيقة</span></div><p class="note">مشي سريع أو دراجة ثابتة أو سباحة. شدة مناسبة: تقدرين على الكلام لكن لا على الغناء. قسّميها على 5 أيام بجلسات 30 دقيقة أو جلسات أقصر 10 دقائق. إن لم تكوني معتادة ابدئي بـ 10 دقائق وزيدي ببطء.</p>'
   +'<div class="ibrow"><span>تقوية</span><span class="num">مرتان بأيام غير متتالية</span></div><p class="note">من 1 إلى 2 مجموعة × 12 إلى 15 تكراراً بوزن خفيف أو وزن الجسم أو أربطة مطاطية، بجهد متوسط وتنفس طبيعي (الزفير عند الجهد).</p>'
   +'<div class="ibrow"><span>عضلات قاع الحوض</span><span class="num">يومياً</span></div><p class="note">شد العضلات كأنك تمنعين البول 5 ثوانٍ ثم ارتخاء 5 ثوانٍ، 10 مرات، 2 إلى 3 مرات يومياً.</p></div>';
  var ex=['جلوس ووقوف من كرسي (سكوات مدعوم): 2 × 12','ضغط على الحائط: 2 × 10 إلى 12','تجديف بشريط مطاطي جالسة: 2 × 12 إلى 15','رفع الكعبين مع الإمساك بالحائط: 2 × 15','رفع الساق على الجانب وأنتِ مستلقية على جنبك: 2 × 12 لكل جهة','وضع القطة والجمل (تمدد الظهر على اليدين والركبتين): 8 إلى 10 مرات'];
  if(tri===1)ex.splice(4,0,'رفع الحوض (جلوت بريدج) على الأرض: 2 × 12، في الثلث الأول فقط');
  else ex.push('تنفس عميق مع تمدد الصدر جالسة: 5 دقائق');
  h+='<div class="card" style="margin-top:8px"><b>جلسة التقوية المقترحة (نص فقط)</b>';ex.forEach(function(x){h+='<div class="ibrow"><span>'+esc(x)+'</span></div>'});h+='</div>';
  h+='<div class="card" style="margin-top:8px"><b>تجنبي</b><p class="note">الأوزان الثقيلة وحبس النفس والشد، القفز والنط والحركات المرتدة، اللانجز بالمشي، الاستلقاء المسطح على الظهر بعد الثلث الأول (والوقوف الساكن الطويل)، التمرين حتى الإرهاق، الرياضات التي فيها احتكاك أو خطر السقوط (كرة، ملاكمة، ركوب خيل، تسلق)، اليوغا الساخنة، الغوص، والتمرين في الحر الشديد أو الرطوبة. لا تستخدمي التمرين للتنحيف أو الحمية خلال الحمل.</p></div>';
  h+='<div class="card" style="margin-top:8px;border:1px solid #c0392b"><b>توقفي فوراً واتصلي بطبيبتك إذا ظهر:</b><ul style="margin:6px 0 0;padding-inline-start:20px">';STOP.forEach(function(x){h+='<li>'+x+'</li>'});h+='</ul></div>';
  return h}
function weekMin(d){var n=new Date(),s=0,l=d.log||{};for(var i=0;i<7;i++){var x=new Date(n);x.setDate(n.getDate()-i);s+=+l[dk(x)]||0}return s}
function card(){
  var d=ld(),h='<h3 style="font-size:20px">الحمل</h3>';
  if(!d.consent){return h+'<p class="note" style="margin-top:2px">قسم اختياري للحامل بإرشادات رياضة عامة ومتحفظة. معلوماتك تبقى على هذا الجهاز فقط.</p><label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" id="pgCons" style="margin-top:4px"><span>أوافق على حفظ معلومات الحمل على هذا الجهاز فقط (لا تدخل في النسخ السحابية).</span></label><button class="btn btn-acc btn-wide" id="pgGo" style="margin-top:10px">متابعة</button>'}
  if(!d.clear){
    h+='<p class="note" style="margin-top:4px">قبل أي خطة: التمرين آمن لمعظم الحوامل، لكن قرار ذلك لطبيبتك. راجعيها أولاً خصوصاً إن كان لديك أحد هذه: '+ASK.join('، ')+'.</p>'
     +'<label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" id="pgClr" style="margin-top:4px"><span>راجعتُ طبيبتي (أو طبيب النساء) وأذنت لي بممارسة الرياضة خلال الحمل.</span></label>'
     +'<button class="btn btn-acc btn-wide" id="pgOk" style="margin-top:10px">عرض الخطة</button><p class="note" style="margin-top:6px">بدون هذا التأكيد لن تظهر أي خطة. اسألي طبيبتك أولاً.</p>'
     +'<div class="spread" style="margin-top:8px"><span class="note">معلومات عامة وليست نصيحة طبية.</span><button class="btn" id="pgDel" style="font-size:12px">حذف بيانات الحمل</button></div>';return h}
  var t=d.tri||1;
  h+='<div class="srow"><span class="lbl">أنتِ في</span><select class="inp" id="pgTri"><option value="1"'+(t===1?' selected':'')+'>الثلث الأول (حتى الأسبوع 13)</option><option value="2"'+(t===2?' selected':'')+'>الثلث الثاني (14 إلى 27)</option><option value="3"'+(t===3?' selected':'')+'>الثلث الثالث (28 فأكثر)</option></select></div>';
  h+=plan(t);
  var w=weekMin(d);
  h+='<div class="card" style="margin-top:8px"><b>سجل اليوم (دقائق مشي أو كارديو خفيف)</b><div class="row" style="gap:8px;margin-top:6px"><input class="inp num" id="pgMin" type="number" min="0" max="120" inputmode="numeric" placeholder="20" style="flex:1"><button class="btn btn-acc" id="pgSave" style="flex:1">حفظ</button></div><p class="note" style="margin-top:6px">هذا الأسبوع: '+w+' من 150 دقيقة</p></div>';
  h+='<p class="note" style="margin-top:8px">المصادر العامة: <a href="https://www.acog.org/womens-health/faqs/exercise-during-pregnancy" target="_blank" rel="noopener">ACOG</a> · <a href="https://ranzcog.edu.au/wp-content/uploads/Exercise-During-Pregnancy.pdf" target="_blank" rel="noopener">RANZCOG</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/" target="_blank" rel="noopener">WHO 2020</a>. معلومات عامة وليست تشخيصاً ولا وصفة. اتبعي دائماً تعليمات طبيبتك.</p>'
   +'<div class="spread" style="margin-top:6px"><button class="btn" id="pgReset" style="font-size:12px">إلغاء إذن الطبيبة</button><button class="btn" id="pgDel" style="font-size:12px">حذف بيانات الحمل</button></div>';
  return h}
function banner(){
  var tr=document.getElementById('v-train');if(!tr)return;var b=document.getElementById('pgBanner');var d=ld();
  if(!(d.consent&&d.clear)){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='pgBanner';b.className='card';b.style.cssText='margin:8px 0;border:1px solid #d9a400';tr.insertBefore(b,tr.firstChild)}
  b.textContent='وضع الحمل: برنامج النادي العادي (أوزان ثقيلة وتمارين الظهر) غير مناسب للحمل. اتبعي خطة قسم الحمل في تبويب التقدم، وإذن طبيبتك.'}
function render(){var el=document.getElementById('pregCard');if(el){el.innerHTML=card();wire()}banner()}
function wire(){
  var g=document.getElementById('pgGo');if(g)g.onclick=function(){if(!document.getElementById('pgCons').checked)return;var d=ld();d.consent=Date.now();sv(d);render()};
  var o=document.getElementById('pgOk');if(o)o.onclick=function(){if(!document.getElementById('pgClr').checked){toast('اسألي طبيبتك أولاً');return}var d=ld();d.clear=Date.now();sv(d);render()};
  var t=document.getElementById('pgTri');if(t)t.onchange=function(){var d=ld();d.tri=+t.value;sv(d);render()};
  var s=document.getElementById('pgSave');if(s)s.onclick=function(){var v=+document.getElementById('pgMin').value;if(!(v>=0&&v<=120))return;var d=ld();d.log=d.log||{};d.log[dk(new Date())]=v;var ks=Object.keys(d.log).sort();while(ks.length>60)delete d.log[ks.shift()];sv(d);render();toast('تم الحفظ')};
  var r=document.getElementById('pgReset');if(r)r.onclick=function(){var d=ld();delete d.clear;sv(d);render()};
  [].forEach.call(document.querySelectorAll('#pregCard #pgDel'),function(x){x.onclick=function(){if(confirm('حذف كل بيانات الحمل من هذا الجهاز؟')){try{localStorage.removeItem(K)}catch(e){}render()}}})}
function mount(){
  var pv=document.getElementById('v-prog');if(pv&&!document.getElementById('pregCard')){var c=document.createElement('div');c.className='card';c.id='pregCard';var ref=document.getElementById('inbodyWrap');pv.insertBefore(c,ref||pv.lastChild)}
  render();document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tab'))setTimeout(banner,80)})}
mount();
})();
