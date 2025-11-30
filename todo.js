const addbtn = document.getElementById('add-btn');
const todoinp = document.getElementById('todo-input');
const todoitems = document.getElementById('todo-items')

addbtn.addEventListener('click',()=>{
    const value = todoinp.value;
    const li = document.createElement('li');
    li.innerText=value;
    const delbutton = document.createElement('button');
    delbutton.innerText = 'X';
    li.appendChild(delbutton);
    todoitems.appendChild(li);
    delbutton.addEventListener('click',function(){
        li.remove();
    })
    todoinp.value='';
});