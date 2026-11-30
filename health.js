/* Health questionnaire + digestion log. Local only (wa_health_v1), consent first, never synced. General info, not medical advice. */
(function(){
var K='wa_health_v1',en=window.I18N&&I18N.lang==='en';
function L(a,e){return en?e:a}
var COND=[['htn',L('ضغط الدم المرتفع','High blood pressure')],['heart',L('أمراض القلب','Heart condition')],['dm',L('السكري','Diabetes')],['asth',L('الربو','Asthma')],['thy',L('الغدة الدرقية','Thyroid')],['anem',L('فقر الدم','Anemia')],['gi',L('مشاكل هضمية (قولون، ارتجاع، حساسية لاكتوز)','Digestive issues (IBS, reflux, lactose)')],['jnt',L('مشاكل مفاصل أو ظهر','Joint or back problems')]];
var BR=[[1,L('صلب جداً','Hard lumps')],[2,L('متكتل','Lumpy')],[3,L('متشقق','Cracked')],[4,L('طبيعي','Normal')],[5,L('لين','Soft')],[6,L('رخو','Mushy')],[7,L('سائل','Liquid')]];
var TXT={
 h:L('صحتك والهضم','Health and digestion'),
 sub:L('اختياري. تبقى معلوماتك على هذا الجهاز فقط ولا تُرسل لأي مكان.','Optional. Your information stays on this device only and is never sent anywhere.'),
 cons:L('أوافق على حفظ معلوماتي الصحية على هذا الجهاز فقط (لا تدخل في النسخ السحابية).','I agree to store my health information on this device only (never in cloud sync).'),
 start:L('ابدأ','Start'),
 qb:L('استبيان الصحة','Health questionnaire'),
 dl:L('سجل الهضم اليوم','Digestion log today'),
 note:L('معلومات عامة للعافية وليست تشخيصاً ولا نصيحة طبية. عند أي قلق راجع طبيبك.','General wellness information, not a diagnosis or medical advice. See your doctor if you are worried.'),
 del:L('حذف كل البيانات الصحية','Delete all health data'),conf:L('حذف الاستبيان وسجل الهضم من هذا الجهاز؟','Delete the questionnaire and digestion log from this device?'),
 saved:L('تم الحفظ','Saved'),
 cq:L('هل لديك أي من هذه الحالات؟ (اختر ما ينطبق)','Do any of these apply? (select all that apply)'),
 med:L('هل تتناول أدوية بانتظام؟','Do you take regular medication?'),
 yes:L('نعم','Yes'),no:L('لا','No'),
 smk:L('التدخين','Smoking'),smo:[['n',L('لا','No')],['s',L('أحياناً','Sometimes')],['y',L('نعم','Yes')]],
 chk:L('آخر فحص طبي شامل','Last full check-up'),chko:[['y1',L('خلال سنة','Within a year')],['y3',L('1 إلى 3 سنوات','1 to 3 years')],['old',L('أكثر من 3 سنوات أو لا أذكر','Over 3 years or unsure')]],
 qsave:L('حفظ الاستبيان','Save questionnaire'),
 stool:L('الإخراج اليوم (مقياس بريستول)','Stool today (Bristol scale)'),none:L('لا شيء','None'),
 bl:L('الانتفاخ','Bloating'),bll:[L('لا','None'),L('خفيف','Mild'),L('متوسط','Moderate'),L('شديد','Severe')],
 rf:L('حرقة أو ارتجاع','Heartburn or reflux'),pn:L('ألم بطن','Stomach pain'),ns:L('غثيان','Nausea'),
 lsave:L('حفظ اليوم','Save today'),
 alarm:L('علامات تستدعي الطبيب فوراً: دم في البراز أو براز أسود، ألم بطن شديد، قيء متكرر، نزول وزن غير مفسّر، أو إسهال أكثر من يومين.','See a doctor promptly for: blood in stool or black stool, severe abdominal pain, repeated vomiting, unexplained weight loss, or diarrhea lasting over 2 days.'),
 last7:L('آخر 7 أيام','Last 7 days'),
 tipB:L('الانتفاخ تكرر كثيراً هذا الأسبوع. جرّب تقليل المقليات والمشروبات الغازية، وكل ببطء، وزد الماء والألياف بالتدريج. إن استمر أكثر من أسبوعين راجع الطبيب.','Bloating came up often this week. Try less fried food and soda, eat slowly, and raise water and fiber gradually. If it lasts over 2 weeks, see a doctor.'),
 tipC:L('الإخراج قليل أو صلب. زد الماء والألياف (خضار، شوفان، بقوليات) والمشي.','Stools are infrequent or hard. Raise water, fiber (vegetables, oats, legumes) and walking.'),
 tipD:L('الإخراج رخو أو سائل في عدة أيام. اشرب سوائل كافية وخفف الدهون والكافيين، وراجع الطبيب إن استمر.','Loose stools on several days. Drink enough fluids, cut fat and caffeine, and see a doctor if it continues.'),
 tipR:L('تكررت الحرقة. تجنب التمرين بعد وجبة كبيرة بأقل من ساعتين، وقلل الأطعمة الحارة والدسمة ليلاً.','Heartburn repeated. Avoid training within 2 hours of a large meal and cut spicy or fatty food at night.')
};
function ld(){try{return JSON.parse(localStorage.getItem(K)||'null')||{}}catch(e){return{}}}
function sv(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dk(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function toast(t){var e=document.getElementById('toast');if(e){e.textContent=t;e.hidden=false;setTimeout(function(){e.hidden=true},2000)}}
function week(){var d=ld(),log=d.log||{},out=[],n=new Date();for(var i=6;i>=0;i--){var x=new Date(n);x.setDate(n.getDate()-i);out.push(log[dk(x)]||null)}return out}
function tips(){
  var w=week().filter(Boolean),o=[];if(w.length<3)return o;
  var bl=w.filter(function(e){return e.bl>=2}).length,rf=w.filter(function(e){return e.rf}).length;
  var hard=w.filter(function(e){return e.b&&e.b<=2}).length,none=w.filter(function(e){return !e.b}).length,loose=w.filter(function(e){return e.b>=6}).length;
  if(bl>=3)o.push(TXT.tipB);if(hard>=3||none>=4)o.push(TXT.tipC);if(loose>=3)o.push(TXT.tipD);if(rf>=3)o.push(TXT.tipR);return o}
function consentHtml(){return '<label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" id="hlCons" style="margin-top:4px"><span>'+TXT.cons+'</span></label><button class="btn btn-acc btn-wide" id="hlGo" style="margin-top:10px">'+TXT.start+'</button>'}
function card(){
  var d=ld();
  var h='<h3 style="font-size:20px">'+TXT.h+'</h3><p class="note" style="margin-top:2px">'+TXT.sub+'</p>';
  if(!d.consent){return h+consentHtml()+'<p class="note" style="margin-top:8px">'+TXT.note+'</p>'}
  var q=d.q;
  h+='<div class="row" style="gap:8px;margin-top:8px"><button class="btn" id="hlQ" style="flex:1">'+TXT.qb+(q?' ✓':'')+'</button></div>';
  var k=dk(new Date()),cur=(d.log||{})[k]||{};
  var br='<div class="row" id="hlBr" style="gap:4px;flex-wrap:wrap;margin-top:4px"><button type="button" class="btn" data-b="0" style="padding:6px 8px;font-size:12px'+((cur.b||0)===0?';outline:2px solid var(--accent)':'')+'">'+TXT.none+'</button>';
  BR.forEach(function(x){br+='<button type="button" class="btn" data-b="'+x[0]+'" style="padding:6px 8px;font-size:12px'+(cur.b===x[0]?';outline:2px solid var(--accent)':'')+'">'+x[0]+' · '+x[1]+'</button>'});br+='</div>';
  var bl='<div class="row" id="hlBl" style="gap:4px;margin-top:4px">';TXT.bll.forEach(function(t,i){bl+='<button type="button" class="btn" data-bl="'+i+'" style="flex:1;padding:6px 2px;font-size:12px'+((cur.bl||0)===i?';outline:2px solid var(--accent)':'')+'">'+t+'</button>'});bl+='</div>';
  h+='<div style="margin-top:12px"><b>'+TXT.dl+'</b><div style="margin-top:6px"><span class="lbl">'+TXT.stool+'</span>'+br+'</div><div style="margin-top:8px"><span class="lbl">'+TXT.bl+'</span>'+bl+'</div>'
   +'<div class="row" style="gap:12px;margin-top:8px;flex-wrap:wrap"><label><input type="checkbox" id="hlRf"'+(cur.rf?' checked':'')+'> '+TXT.rf+'</label><label><input type="checkbox" id="hlPn"'+(cur.pn?' checked':'')+'> '+TXT.pn+'</label><label><input type="checkbox" id="hlNs"'+(cur.ns?' checked':'')+'> '+TXT.ns+'</label></div>'
   +'<button class="btn btn-acc btn-wide" id="hlSave" style="margin-top:10px">'+TXT.lsave+'</button></div>';
  var w=week().filter(Boolean).length;
  h+='<p class="note" style="margin-top:8px">'+TXT.last7+': '+w+'/7</p>';
  tips().forEach(function(t){h+='<p class="note" style="margin-top:4px;color:var(--fg)">'+esc(t)+'</p>'});
  h+='<p class="note" style="margin-top:8px">'+TXT.alarm+'</p><div class="spread" style="margin-top:6px"><span class="note">'+TXT.note+'</span><button class="btn" id="hlDel" style="font-size:12px">'+TXT.del+'</button></div>';
  return h;
}
function render(){var el=document.getElementById('healthCard');if(el){el.innerHTML=card();wire()}}
function wire(){
  var g=document.getElementById('hlGo');if(g)g.onclick=function(){if(!document.getElementById('hlCons').checked)return;var d=ld();d.consent=Date.now();sv(d);render()};
  var br=document.getElementById('hlBr');if(br)br.onclick=function(e){var b=e.target.closest('[data-b]');if(!b)return;br.setAttribute('data-sel',b.getAttribute('data-b'));[].forEach.call(br.querySelectorAll('[data-b]'),function(x){x.style.outline=x===b?'2px solid var(--accent)':'none'})};
  var bl=document.getElementById('hlBl');if(bl)bl.onclick=function(e){var b=e.target.closest('[data-bl]');if(!b)return;bl.setAttribute('data-sel',b.getAttribute('data-bl'));[].forEach.call(bl.querySelectorAll('[data-bl]'),function(x){x.style.outline=x===b?'2px solid var(--accent)':'none'})};
  var s=document.getElementById('hlSave');if(s)s.onclick=function(){var d=ld();d.log=d.log||{};var cur=d.log[dk(new Date())]||{};
    var b=br.getAttribute('data-sel');var bll=bl.getAttribute('data-sel');
    d.log[dk(new Date())]={b:b!=null?+b:(cur.b||0),bl:bll!=null?+bll:(cur.bl||0),rf:document.getElementById('hlRf').checked,pn:document.getElementById('hlPn').checked,ns:document.getElementById('hlNs').checked};
    var ks=Object.keys(d.log).sort();while(ks.length>120)delete d.log[ks.shift()];sv(d);render();toast(TXT.saved)};
  var dl=document.getElementById('hlDel');if(dl)dl.onclick=function(){if(confirm(TXT.conf)){try{localStorage.removeItem(K)}catch(e){}render();toast(TXT.saved)}};
  var q=document.getElementById('hlQ');if(q)q.onclick=openQ;
}
function openQ(){
  var s=document.getElementById('sheetIn');if(!s)return;var d=ld();if(!d.consent){return}
  var q=d.q||{c:[]};
  var h='<h2>'+TXT.qb+'</h2><p class="note">'+TXT.sub+'</p><p class="lbl">'+TXT.cq+'</p><div style="display:grid;gap:6px;margin-top:4px">';
  COND.forEach(function(c){h+='<label><input type="checkbox" class="hlC" value="'+c[0]+'"'+((q.c||[]).indexOf(c[0])>=0?' checked':'')+'> '+c[1]+'</label>'});
  h+='</div><div class="srow"><span class="lbl">'+TXT.med+'</span><select class="inp" id="hlMed"><option value="n"'+(q.med==='y'?'':' selected')+'>'+TXT.no+'</option><option value="y"'+(q.med==='y'?' selected':'')+'>'+TXT.yes+'</option></select></div>';
  h+='<div class="srow"><span class="lbl">'+TXT.smk+'</span><select class="inp" id="hlSmk">'+TXT.smo.map(function(o){return '<option value="'+o[0]+'"'+(q.smk===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></div>';
  h+='<div class="srow"><span class="lbl">'+TXT.chk+'</span><select class="inp" id="hlChk">'+TXT.chko.map(function(o){return '<option value="'+o[0]+'"'+(q.chk===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></div>';
  h+='<p class="note">'+TXT.note+'</p><button class="btn btn-acc btn-wide" id="hlQSave" style="margin-top:12px">'+TXT.qsave+'</button><button class="btn btn-ghost btn-wide" id="closeSheet" style="margin-top:8px">'+L('إغلاق','Close')+'</button>';
  s.innerHTML=h;document.getElementById('sheet').hidden=false;
  document.getElementById('hlQSave').onclick=function(){var d=ld();d.q={c:[].map.call(s.querySelectorAll('.hlC:checked'),function(x){return x.value}),med:document.getElementById('hlMed').value,smk:document.getElementById('hlSmk').value,chk:document.getElementById('hlChk').value,ts:Date.now()};sv(d);document.getElementById('sheet').hidden=true;render();toast(TXT.saved)};
}
function hookInbody(){
  var s=document.getElementById('sheetIn');if(!s||!window.MutationObserver)return;
  new MutationObserver(function(){
    if(!s.querySelector('#inbSave')||s.querySelector('#hlOpen'))return;
    var d=ld();var b=document.createElement('button');b.className='btn btn-ghost btn-wide';b.id='hlOpen';b.style.marginTop='8px';b.textContent=TXT.qb+L(' (اختياري)',' (optional)')+(d.q?' ✓':'');
    var sv0=s.querySelector('#inbSave');sv0.parentNode.insertBefore(b,sv0.nextSibling);
    b.onclick=function(){var d=ld();if(!d.consent){document.getElementById('sheet').hidden=true;var pv=document.getElementById('healthCard');if(pv)pv.scrollIntoView();return}openQ()};
  }).observe(s,{childList:true});
}
function mount(){
  var pv=document.getElementById('v-prog');if(pv&&!document.getElementById('healthCard')){var c=document.createElement('div');c.className='card';c.id='healthCard';var ref=document.getElementById('inbodyWrap');pv.insertBefore(c,ref||pv.lastChild)}
  render();hookInbody();
}
mount();
})();
