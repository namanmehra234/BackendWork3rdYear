// create a new element using createElement function 
// add data in that element either using innertext or innerahtml
// insert new element in parent container using append child or append
let todo={
    id:234234,
    title:"study at 9pm"
}
let todocontainer = document.querySelector(".todocontainer")
function addtodo(todo){
    let li = document.createElement("li");
    li.innerHTML=<div>
        <input type="checkbox" name=" " id="">
            <h1>${todo.title}</h1>
            <div>
                <button>no</button>
                <button>__</button>
            </div>
            </input>
    </div>
    todocontainer.appendChild(li)
}