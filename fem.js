/* Feminine wording layer: runs only when wa_sex=female. Text nodes only, never inputs or the greeting. */
(function(){
try{if(localStorage.getItem('wa_sex')!=='female')return}catch(e){return}
var M={'اكتب':'اكتبي','اختر':'اختاري','اختار':'اختاري','ادخل':'ادخلي','اضغط':'اضغطي','ابدأ':'ابدأي','اعمل':'اعملي','أضف':'أضيفي','ضيف':'ضيفي','شوف':'شوفي','خد':'خدي','ارفع':'ارفعي','استخدم':'استخدمي','اسحب':'اسحبي','ارجع':'ارجعي','امسح':'امسحي','احذف':'احذفي','احفظ':'احفظي','اظبط':'اظبطي','اضبط':'اضبطي','اتأكد':'اتأكدي','اطلب':'اطلبي','افتح':'افتحي','انسخ':'انسخي','الصق':'الصقي','خلي':'خلّي','شارك':'شاركي','ابعت':'ابعتي','أوقف':'أوقفي','سجّل':'سجّلي','حدّد':'حدّدي','جرّب':'جرّبي','ركّز':'ركّزي','تأكد':'تأكدي','راجع':'راجعي','عدّل':'عدّلي','فعّل':'فعّلي','شغّل':'شغّلي','انتظر':'انتظري','استنى':'استني','تابع':'تابعي','اشرب':'اشربي','عايز':'عايزة','سوّ':'سوّي','انتبه':'انتبهي','اشتغل':'اشتغلي','واشتغل':'واشتغلي','ريّح':'ريّحي','ريح':'ريّحي','مرتاح':'مرتاحة','تعبان':'تعبانة','اسمع':'اسمعي','قول':'قولي','ابقى':'ابقي','خليك':'خليكي','ارتاح':'ارتاحي','استريح':'استريحي','اهتم':'اهتمي','حابب':'حابّة','مستعد':'مستعدة','جاهز':'جاهزة','نشيط':'نشيطة','ملتزم':'ملتزمة','مبتدئ':'مبتدئة','متقدم':'متقدمة','صاحبك':'صاحبتك','بطل':'بطلة'};
var keys=Object.keys(M).sort(function(a,b){return b.length-a.length});
var AR='\\u0621-\\u064a';
var re=new RegExp('(^|[^'+AR+'])('+keys.join('|')+')(?![' +AR+'])','g');
function fix(s){return s.replace(re,function(_,p,w){return p+M[w]})}
function skip(n){var p=n.parentNode;while(p&&p.nodeType===1){var t=p.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SCRIPT'||t==='STYLE'||t==='SELECT'||p.id==='greet'||p.isContentEditable)return true;p=p.parentNode}return false}
function walk(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,l=[];
  while(n=w.nextNode())l.push(n);
  l.forEach(function(n){var v=n.nodeValue;if(!v||!/[\u0621-\u064a]/.test(v)||skip(n))return;var r=fix(v);if(r!==v)n.nodeValue=r});
}
var busy=false,tm=null;
function run(){if(busy)return;busy=true;try{walk(document.body)}catch(e){}busy=false}
function start(){run();new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(run,120)}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
