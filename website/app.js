const cards = document.querySelectorAll('.search_bx .card');

cards.forEach(card => {
    const input = card.querySelector('input');
    const icon = card.querySelector('.bi');
//event có thể click hoặc input hoặc keydowb keyup
    input.addEventListener('input', () => {
        icon.style.transform = input.value
            ? 'rotate(180deg)'
            : 'rotate(0deg)';
    });
});


//lấy tất cả các thẻ trong input  e:là từng input trong chuôi input i là thứ tự  1,2,3
let menu_btn=document.getElementsByClassName('bi-three-dots')[0];
let menu_bx=document.getElementById('menu_bx');
menu_btn.addEventListener('click',()=>{
    menu_bx.classList.toggle('ul_active');
})