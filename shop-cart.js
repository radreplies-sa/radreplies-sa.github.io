(function(){
var cart={};try{cart=JSON.parse(localStorage.getItem('shop_cart')||'{}')}catch(e){}
var bank='',geo=null;
function $(s,r){return (r||document).querySelector(s)}
function esc(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML}
function WAN(){return String(window.WA||'')}
function SHOP(){var h=document.getElementById('h');return h?h.textContent:''}
var css='.o2{display:flex;gap:8px;margin-top:auto}.o2 button{flex:1;font:inherit;font-family:"Noto Kufi Arabic",Tahoma,sans-serif;font-size:15px;font-weight:700;border-radius:12px;padding:10px 6px;cursor:pointer;border:1px solid rgba(242,176,40,.6)}.o2 .add{background:#f2b028;color:#13213b;border-color:transparent}.o2 .ask{background:transparent;color:#ffffff;text-align:center}.o2 .ask,.o2 a{flex:.8;text-decoration:none;color:#ffffff;font-size:14px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(242,176,40,.6);border-radius:12px}'
+'#cartfab{position:fixed;bottom:16px;right:16px;z-index:31;background:#f2b028;color:#13213b;border:0;padding:12px 22px;border-radius:40px;font-weight:700;font-size:16px;font-family:"Noto Kufi Arabic",Tahoma,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4);cursor:pointer;display:none}'
+'#ov{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:50;display:none;overflow:auto;padding:16px}#ov .bx{max-width:560px;margin:0 auto;background:#13213b;border:1px solid rgba(242,176,40,.4);border-radius:18px;padding:20px;color:#ffffff;font-family:"Noto Kufi Arabic",Tahoma,sans-serif}'
+'#ov h3{margin:0 0 4px;color:#f2b028;font-size:22px}#ov label{display:block;margin:12px 0 4px;font-size:14px;color:#f2b028}#ov input,#ov textarea,#ov select{width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid rgba(242,176,40,.35);background:#1d3560;color:#fff}'
+'#ov .it{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid rgba(242,176,40,.2)}#ov .it button{width:32px;height:32px;border-radius:50%;border:1px solid rgba(242,176,40,.6);background:transparent;color:#ffffff;font-size:18px;cursor:pointer}'
+'#ov .row{display:flex;gap:10px;flex-wrap:wrap}#ov .row label{display:flex;align-items:center;gap:6px;margin:6px 0;color:#ffffff;font-size:15px}#ov .row input{width:auto}'
+'#ov .go{width:100%;margin-top:16px;padding:13px;border:0;border-radius:12px;background:#25d366;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer}#ov .sm{font-size:13px;color:#cdd6e8;line-height:1.8;margin:6px 0}#ov .x{float:left;background:transparent;border:0;color:#ffffff;font-size:26px;cursor:pointer}#ov .gl{margin-top:8px;padding:8px 14px;border-radius:10px;border:1px solid rgba(242,176,40,.6);background:transparent;color:#ffffff;font:inherit;font-size:14px;cursor:pointer}#ov .er{color:#ff9a9a;font-size:14px;margin-top:8px}'
+'@media(max-width:420px){.o2 button,.o2 a{font-size:13px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function save(){try{localStorage.setItem('shop_cart',JSON.stringify(cart))}catch(e){}fab()}
function count(){var n=0;for(var k in cart)n+=cart[k].q;return n}
var fb=document.createElement('button');fb.id='cartfab';fb.type='button';document.body.appendChild(fb);fb.onclick=openCart;
function fab(){var n=count();fb.style.display=n?'block':'none';fb.textContent='سلتي ('+n+')'}
window.ShopCart={setBank:function(b){bank=b||''},add:function(n){var c=cart[n]||(cart[n]={n:n,q:0});c.q++;save()},open:function(){openCart()}};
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
var L=['السلام عليكم، طلب جديد من '+(/^\s*متجر/.test(SHOP())?SHOP():'متجر '+SHOP()),'','الاسم: '+n,'الجوال: '+t];if(h)L.push('هاتف المنزل: '+h);
L.push('الاستلام: '+(d==='d'?'توصيل':'استلام من المتجر'));if(d==='d'){if(a)L.push('العنوان: '+a);if(geo)L.push('الموقع: https://maps.google.com/?q='+geo)}
L.push('','الطلب:');var i=0;for(var k in cart){L.push((++i)+'. '+cart[k].n+' × '+cart[k].q)}
L.push('','طريقة الدفع: تحويل بنكي (سأرسل صورة الإيصال هنا بعد التحويل)');if(o)L.push('ملاحظات: '+o);
window.open('https://wa.me/'+WAN()+'?text='+encodeURIComponent(L.join('\n')),'_blank');
cart={};save();ov.innerHTML='<div class="bx"><button class="x" type="button" id="cx">×</button><h3>تم تجهيز طلبك</h3><p class="sm">فتحنا لك واتساب والرسالة جاهزة. اضغط إرسال، ثم أرسل صورة إيصال التحويل في نفس المحادثة.</p></div>';$('#cx').onclick=closeCart}
fab();

document.addEventListener('click',function(e){var a=e.target.closest('[data-add]');if(!a)return;e.preventDefault();window.ShopCart.add(a.getAttribute('data-add'));var t=a.textContent;a.textContent='تمت الإضافة';setTimeout(function(){a.textContent=t},1200)});
})();
