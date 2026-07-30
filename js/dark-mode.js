let mode=document.querySelector('.mode');
let body=document.querySelector('body')
mode.addEventListener('click', ()=>{
    body.classList.toggle('dark-mode')
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('mode', 'dark')
    } else {
        localStorage.setItem('mode', 'light')
    }
})

if (localStorage.getItem('mode')=='dark') {
    body.classList.add('dark-mode');
} 