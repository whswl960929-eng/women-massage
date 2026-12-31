document.addEventListener('click',e=>{if(e.target.id==='menu'){const b=e.target,on=document.querySelector('nav').classList.toggle('open');b.setAttribute('aria-expanded',on);b.textContent=on?'×':'☰';b.setAttribute('aria-label',on?'메뉴 닫기':'메뉴 열기')}})
if(location.protocol==='file:')for(let a of document.links)if(a.protocol==='file:'&&a.pathname.endsWith('/'))a.href+='index.html'
const field=document.querySelector('#find'),sel=document.querySelector('#region');if(field){const run=()=>{let n=0;for(let a of document.querySelectorAll('.line')){a.hidden=!(a.textContent.toLowerCase().includes(field.value.toLowerCase().trim())&&(sel.value==='전체'||a.dataset.city===sel.value));if(!a.hidden)n++}document.querySelector('#none').hidden=n>0};field.oninput=sel.onchange=run;run()}
;(function bindCare(){
document.addEventListener('click',async e=>{
let btn=e.target.closest('.choose button')
if(!btn)return
let panel=btn.closest('.choose'),msg=panel.querySelector('.msg'),copy=panel.querySelector('.clip')
if(btn.dataset.min){
panel.querySelectorAll('[data-min]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
msg.textContent=panel.dataset.town+'에서 아로마 '+btn.dataset.min+'분을 받고 싶어요. 가능한 시간과 총금액을 알려주세요.'
copy.textContent='문의 문구 복사'
}else{
try{await navigator.clipboard.writeText(msg.textContent);copy.textContent='복사 완료 ✓'}catch{let r=document.createRange();r.selectNodeContents(msg);let s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent='선택한 글을 복사하세요'}
}
})
})()