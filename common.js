const KEY='haqiba_data_v1';
const defData=()=>({shop:{name:'متجري',phone:'',cur:'$'},products:[],orders:[],seq:1});
function load(){try{return Object.assign(defData(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return defData()}}
function save(d){localStorage.setItem(KEY,JSON.stringify(d))}
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))))};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{v=parseFloat(String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));return isFinite(v)?v:0};
const fmt=n=>(Math.round(n*100)/100).toLocaleString('en-US');
