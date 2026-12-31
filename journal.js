document.querySelector('#compose').onsubmit=async e=>{
e.preventDefault();let msg=document.getElementById('result'),body='[익명 후기 게시 동의] '+document.getElementById('subject').value.trim()+'\n'+document.getElementById('content').value.trim()
let box=document.createElement('textarea');box.readOnly=true;box.value=body
let a=document.createElement('a');a.href='https://open.kakao.com/o/sWYHgzSh';a.className='button';a.textContent='카카오톡 열기 ↗';a.target='_blank';a.rel='noopener'
let label='아래 글을 복사한 뒤 카카오톡에 붙여넣어 보내주세요.'
try{await navigator.clipboard.writeText(body);label='복사했어요. 카카오톡에 붙여넣어 보내주세요.'}catch{}
msg.replaceChildren(label,box,a)
}