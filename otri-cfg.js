window.OTRI_BASES=['https://heartfelt-gumption-eb9473.netlify.app/sb','https://xocwwbpmmuymdngbuium.supabase.co'];
window.OTRI_KEY='sb_publishable_HuFxJfNy0hAxboo5mSqR3Q_GUN29Q7M';
window.OTRI_F=function(path,opt){var bs=window.OTRI_BASES,pref=null;try{pref=sessionStorage.getItem('otri_base')}catch(e){}
var order=bs.slice();if(pref&&order.indexOf(pref)>0){order.splice(order.indexOf(pref),1);order.unshift(pref)}
opt=opt||{};opt.headers=Object.assign({apikey:window.OTRI_KEY},opt.headers||{});
function go(i){if(i>=order.length)return Promise.reject(new Error('net'));var c=typeof AbortController!=='undefined'?new AbortController():null,t=setTimeout(function(){if(c)c.abort()},7000),o=Object.assign({},opt);if(c)o.signal=c.signal;
return fetch(order[i]+path,o).then(function(r){clearTimeout(t);try{sessionStorage.setItem('otri_base',order[i])}catch(e){}return r}).catch(function(){clearTimeout(t);return go(i+1)})}
return go(0)};
window.OTRI_PROBE=function(){return Promise.all(window.OTRI_BASES.map(function(b,i){var t0=Date.now();return new Promise(function(res){var c=typeof AbortController!=='undefined'?new AbortController():null,t=setTimeout(function(){if(c)c.abort()},7000);fetch(b+'/rest/v1/settings?select=k&limit=1',{headers:{apikey:window.OTRI_KEY},signal:c?c.signal:undefined}).then(function(r){clearTimeout(t);res('خادم '+(i+1)+': '+(r.ok?'يعمل':'رد '+r.status)+' ('+(Date.now()-t0)+'ms)')}).catch(function(e){clearTimeout(t);res('خادم '+(i+1)+': لا يصل ('+((e&&e.name)||'خطأ')+')')})})}))};
