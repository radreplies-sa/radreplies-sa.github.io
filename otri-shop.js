(function(){
var SB='https://xocwwbpmmuymdngbuium.supabase.co',K='sb_publishable_HuFxJfNy0hAxboo5mSqR3Q_GUN29Q7M',WA='966590378092',SHOP='عطري';
var CATS={men:'عطور رجالية',women:'عطور نسائية',oud:'عود وبخور',gifts:'هدايا'};
var cart={};try{cart=JSON.parse(localStorage.getItem('otri_cart')||'{}')}catch(e){}
var bank='',geo=null;
function $(s,r){return (r||document).querySelector(s)}
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
var css='.o2{display:flex;gap:8px;margin-top:auto}.o2 button{flex:1;font:inherit;font-family:"Noto Kufi Arabic",Tahoma,sans-serif;font-size:15px;font-weight:700;border-radius:12px;padding:10px 6px;cursor:pointer;border:1px solid rgba(227,189,116,.6)}.o2 .add{background:linear-gradient(135deg,#e9c987,#c9964a);color:#2b1018;border-color:transparent}.o2 .ask{background:transparent;color:#f6e9d2;text-align:center}.o2 .ask,.o2 a{flex:.8;text-decoration:none;color:#f6e9d2;font-size:14px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(227,189,116,.6);border-radius:12px}'
+'#cartfab{position:fixed;bottom:16px;right:16px;z-index:31;background:linear-gradient(135deg,#e9c987,#c9964a);color:#2b1018;border:0;padding:12px 22px;border-radius:40px;font-weight:700;font-size:16px;font-family:"Noto Kufi Arabic",Tahoma,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4);cursor:pointer;display:none}'
+'#ov{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:50;display:none;overflow:auto;padding:16px}#ov .bx{max-width:560px;margin:0 auto;background:#1f0b13;border:1px solid rgba(214,170,90,.4);border-radius:18px;padding:20px;color:#f6e9d2;font-family:"Noto Kufi Arabic",Tahoma,sans-serif}'
+'#ov h3{margin:0 0 4px;color:#e3bd74;font-size:22px}#ov label{display:block;margin:12px 0 4px;font-size:14px;color:#e3bd74}#ov input,#ov textarea,#ov select{width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid rgba(214,170,90,.35);background:#2a1019;color:#fff}'
+'#ov .it{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid rgba(214,170,90,.2)}#ov .it button{width:32px;height:32px;border-radius:50%;border:1px solid rgba(227,189,116,.6);background:transparent;color:#f6e9d2;font-size:18px;cursor:pointer}'
+'#ov .row{display:flex;gap:10px;flex-wrap:wrap}#ov .row label{display:flex;align-items:center;gap:6px;margin:6px 0;color:#f6e9d2;font-size:15px}#ov .row input{width:auto}'
+'#ov .go{width:100%;margin-top:16px;padding:13px;border:0;border-radius:12px;background:#25d366;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}#ov .sm{font-size:13px;color:#d9c3a0;line-height:1.8;margin:6px 0}#ov .x{float:left;background:transparent;border:0;color:#f6e9d2;font-size:26px;cursor:pointer}#ov .gl{margin-top:8px;padding:8px 14px;border-radius:10px;border:1px solid rgba(227,189,116,.6);background:transparent;color:#f6e9d2;font:inherit;font-size:14px;cursor:pointer}#ov .er{color:#ff9a9a;font-size:14px;margin-top:8px}'
+'@media(max-width:420px){.o2 button,.o2 a{font-size:13px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function save(){try{localStorage.setItem('otri_cart',JSON.stringify(cart))}catch(e){}fab()}
function count(){var n=0;for(var k in cart)n+=cart[k].q;return n}
var fb=document.createElement('button');fb.id='cartfab';fb.type='button';document.body.appendChild(fb);fb.onclick=openCart;
function fab(){var n=count();fb.style.display=n?'block':'none';fb.textContent='سلتي ('+n+')'}
function msgLink(name){return'https://wa.me/'+WA+'?text='+encodeURIComponent('السلام عليكم، أريد الاستفسار عن: '+name+' من '+SHOP)}
function card(p){var a=document.createElement('article');a.className='p';a.setAttribute('data-c',p.cat);
a.innerHTML='<div class="im"'+(p.img?'':' data-img="'+esc(p.ikey||'')+'"')+' style="background-position:50% 50%'+(p.img?';background-image:url('+p.img+')':'')+'"></div><div class="bd"><span class="ct">'+esc(CATS[p.cat]||'')+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.descr)+'</p><div class="o2"><button type="button" class="add">أضف للسلة</button><a href="'+msgLink(p.name)+'">استفسار</a></div></div>';
$('.add',a).onclick=function(){var c=cart[p.id]||(cart[p.id]={n:p.name,q:0});c.q++;save();this.textContent='تمت الإضافة';var b=this;setTimeout(function(){b.textContent='أضف للسلة'},1200)};return a}
function render(list){var pg=$('#pg');if(!pg)return;pg.innerHTML='';list.forEach(function(p){pg.appendChild(card(p))});if(window.imgReady)window.imgReady();var on=$('#tabs button.on');if(on&&on.getAttribute('data-c'))show(on.getAttribute('data-c'))}
function show(c){document.querySelectorAll('#pg .p').forEach(function(p){p.style.display=(!c||p.getAttribute('data-c')===c)?'':'none'})}
(window.OTRI_F?OTRI_F('/rest/v1/products?select=id,cat,name,descr,img,ikey&order=created_at.desc,id.desc'):fetch(SB+'/rest/v1/products?select=id,cat,name,descr,img,ikey&order=created_at.desc,id.desc',{headers:{apikey:K}})).then(function(r){return r.json()}).then(function(l){if(Array.isArray(l)){render(l)}}).catch(function(){});
(window.OTRI_F?OTRI_F('/rest/v1/settings?select=v&k=eq.bank'):fetch(SB+'/rest/v1/settings?select=v&k=eq.bank',{headers:{apikey:K}})).then(function(r){return r.json()}).then(function(l){if(l&&l[0])bank=l[0].v||''}).catch(function(){});
var ov=document.createElement('div');ov.id='ov';document.body.appendChild(ov);
function closeCart(){ov.style.display='none'}
function openCart(){ov.style.display='block';draw()}
function draw(){var ids=Object.keys(cart),h='<div class="bx"><button class="x" type="button" id="cx">×</button><h3>سلة الطلب</h3>';
if(!ids.length){h+='<p class="sm">السلة فارغة. اختر منتجات من المتجر.</p></div>';ov.innerHTML=h;$('#cx').onclick=closeCart;return}
ids.forEach(function(id){h+='<div class="it"><span>'+esc(cart[id].n)+'</span><span><button type="button" data-m="'+id+'">−</button> <b>'+cart[id].q+'</b> <button type="button" data-p="'+id+'">+</button></span></div>'});
h+='<label>الاسم *</label><input id="f_n" autocomplete="name"><label>رقم الجوال *</label><input id="f_t" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx"><label>رقم هاتف المنزل (اختياري)</label><input id="f_h" type="tel" inputmode="tel">'
+'<label>طريقة الاستلام</label><div class="row"><label><input type="radio" name="f_d" value="d" checked> توصيل</label><label><input type="radio" name="f_d" value="p"> استلام من المتجر</label></div>'
+'<div id="addr"><label>العنوان * (المدينة، الحي، الشارع، رقم المنزل)</label><textarea id="f_a" rows="3"></textarea><button type="button" class="gl" id="gl">مشاركة موقعي (اختياري)</button><div class="sm" id="gs"></div></div>'
+'<label>ملاحظات (اختياري)</label><input id="f_o">'
+'<label>طريقة الدفع</label><select id="f_p"><option>تحويل بنكي</option></select>'
+'<div class="sm">'+(bank?'بيانات التحويل:<br><b style="white-space:pre-line;color:#fff">'+esc(bank)+'</b>':'بيانات التحويل يرسلها لك المتجر على واتساب بعد استلام طلبك.')+'<br>بعد التحويل أرسل صورة الإيصال في نفس محادثة واتساب. الدفع بالبطاقة غير متاح حالياً.</div>'
+'<div class="er" id="er"></div><button type="button" class="go" id="go">إرسال الطلب عبر واتساب</button><p class="sm">بياناتك تصل إلى المتجر فقط عبر واتساب ولا تُحفظ في أي مكان آخر.</p></div>';
ov.innerHTML=h;$('#cx').onclick=closeCart;
ov.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){var i=b.getAttribute('data-m');if(--cart[i].q<=0)delete cart[i];save();draw()}});
ov.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){cart[b.getAttribute('data-p')].q++;save();draw()}});
ov.querySelectorAll('input[name=f_d]').forEach(function(r){r.onchange=function(){$('#addr').style.display=document.querySelector('input[name=f_d]:checked').value==='d'?'':'none'}});
$('#gl').onclick=function(){var s=$('#gs');if(!navigator.geolocation){s.textContent='المتصفح لا يدعم تحديد الموقع. اكتب العنوان.';return}s.textContent='جار تحديد الموقع...';navigator.geolocation.getCurrentPosition(function(p){geo=p.coords.latitude.toFixed(6)+','+p.coords.longitude.toFixed(6);s.textContent='تم تحديد موقعك وسيُرفق بالطلب.'},function(){s.textContent='تعذر تحديد الموقع. اكتب العنوان.'},{timeout:10000})};
$('#go').onclick=send}
function send(){var n=$('#f_n').value.trim(),t=$('#f_t').value.trim(),h=$('#f_h').value.trim(),a=$('#f_a').value.trim(),o=$('#f_o').value.trim(),d=document.querySelector('input[name=f_d]:checked').value,er=$('#er');
if(!n){er.textContent='اكتب اسمك.';return}if(t.replace(/\D/g,'').length<9){er.textContent='اكتب رقم جوال صحيح.';return}if(d==='d'&&!a&&!geo){er.textContent='اكتب عنوان التوصيل أو شارك موقعك.';return}
var L=['السلام عليكم، طلب جديد من متجر '+SHOP,'','الاسم: '+n,'الجوال: '+t];if(h)L.push('هاتف المنزل: '+h);
L.push('الاستلام: '+(d==='d'?'توصيل':'استلام من المتجر'));if(d==='d'){if(a)L.push('العنوان: '+a);if(geo)L.push('الموقع: https://maps.google.com/?q='+geo)}
L.push('','الطلب:');var i=0;for(var k in cart){L.push((++i)+'. '+cart[k].n+' × '+cart[k].q)}
L.push('','طريقة الدفع: تحويل بنكي (سأرسل صورة الإيصال هنا بعد التحويل)');if(o)L.push('ملاحظات: '+o);
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n')),'_blank');
cart={};save();ov.innerHTML='<div class="bx"><button class="x" type="button" id="cx">×</button><h3>تم تجهيز طلبك</h3><p class="sm">فتحنا لك واتساب والرسالة جاهزة. اضغط إرسال، ثم أرسل صورة إيصال التحويل في نفس المحادثة.</p></div>';$('#cx').onclick=closeCart}
fab();
})();

/* دخول صاحب المتجر: لوحة الإدارة داخل نفس الصفحة، بكلمة مرور المالك */
(function(){
var css=document.createElement('style');css.textContent='#oa{position:fixed;inset:0;z-index:99999;background:#150810;display:none;flex-direction:column}#oa.on{display:flex}#oa .bar{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#2a0f1c;color:#e3bd74;font-family:inherit}#oa .bar button{background:#e3bd74;color:#2a0f1c;border:0;border-radius:20px;padding:8px 18px;font:inherit;font-weight:700;cursor:pointer}#oa iframe{flex:1;border:0;width:100%;background:#150810}#oal,#oah{background:transparent;border:1.5px solid #e3bd74;color:#e3bd74;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border-radius:30px;padding:7px 16px;white-space:nowrap}#oal{display:block;margin:14px auto 0;font-size:15px;padding:10px 22px}#oah{margin-right:auto;margin-left:0;flex:none}#oal:hover,#oah:hover{background:#e3bd74;color:#2a0f1c}';
document.head.appendChild(css);
var o=document.createElement('div');o.id='oa';o.innerHTML='<div class="bar"><b>لوحة المتجر</b><button type="button" id="oab">العودة إلى المتجر</button></div>';
document.body.appendChild(o);
function open_(){if(!o.querySelector('iframe')){var f=document.createElement('iframe');f.src='otri-admin.html?embed=1';f.title='لوحة المتجر';o.appendChild(f)}o.classList.add('on');document.documentElement.style.overflow='hidden'}
function close_(){o.classList.remove('on');document.documentElement.style.overflow='';if(location.hash==='#admin')history.replaceState(null,'',location.pathname);location.reload()}
document.getElementById('oab').onclick=close_;
window.addEventListener('message',function(e){if(e.data==='otri-close')close_()});
var ft=document.querySelector('footer');if(ft){var b=document.createElement('button');b.type='button';b.id='oal';b.textContent='دخول صاحب المتجر / لوحة التحكم';b.onclick=open_;ft.appendChild(b)}var nv=document.querySelector('nav');if(nv){var h=document.createElement('button');h.type='button';h.id='oah';h.textContent='دخول صاحب المتجر';h.onclick=open_;nv.appendChild(h)}
if(location.hash==='#admin')open_();
})();
