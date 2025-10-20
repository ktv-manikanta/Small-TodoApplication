let todoItemsContainer = document.getElementById("todoItemsContainer");
let addtodobutotn=document.getElementById("addTodobutton");
let todoList = [
  {
    text: "Learn HTML",
    uniqueNo:1
  },
  {
    text: "Learn CSS",
    uniqueNo:2
  },
  {
    text: "Learn JavaScript",
    uniqueNo:3
  }
];
function onaddtodo(){
    let todosCount=todoList.length;
    todosCount=todosCount+1;
    let userInputElement=document.getElementById("todoUserInput");
    let userInputValue= userInputElement.value;
    if (userInputValue===""){
        alert("validInpurt");
        return;
    }
    let newTodo={
        text:userInputValue,
        uniqueNo:todosCount
    };
    createAndAppendTodo(newTodo);
    userInputElement.value="";
}
addtodobutotn.onclick=function(){
    onaddtodo();
}
function  onTodoStatusChange(checkboxId,labelId){
    let checkIdElement=document.getElementById(checkboxId);
    let labelIdElement=document.getElementById(labelId);
    labelIdElement.classList.toggle('checked');
}
function onDeleteTodo(todoId){
    let todoElement=document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);
}
function createAndAppendTodo(todo) {
     let checkboxId="checkbox"+todo.uniqueNo;
     let labelId="label"+todo.uniqueNo;
     let todoId="todo"+todo.uniqueNo;
  let todoElement = document.createElement("li");
  todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
  todoItemsContainer.appendChild(todoElement);
  todoElement.id=todoId;

  let inputElement = document.createElement("input");
  inputElement.type = "checkbox";
  inputElement.id = checkboxId;
  inputElement.classList.add("checkbox-input");
  todoElement.appendChild(inputElement);
  inputElement.onclick=function(){
        onTodoStatusChange(checkboxId,labelId);
  }
  let labelContainer = document.createElement("div");
  labelContainer.classList.add("label-container", "d-flex", "flex-row");
  todoElement.appendChild(labelContainer);

  let labelElement = document.createElement("label");
  labelElement.setAttribute("for", checkboxId);
  labelElement.classList.add("checkbox-label");
  labelElement.textContent = todo.text;
  labelContainer.appendChild(labelElement);
  labelElement.id=labelId;

  let deleteIconContainer = document.createElement("div");
  deleteIconContainer.classList.add("delete-icon-container");
  labelContainer.appendChild(deleteIconContainer);

  let deleteIcon = document.createElement("i");
  deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
  deleteIconContainer.appendChild(deleteIcon);
  deleteIcon.onclick=function(){
      onDeleteTodo(todoId);
  }
}

for (let todo of todoList) {
  createAndAppendTodo(todo);
}