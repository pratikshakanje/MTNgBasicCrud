import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from 'src/app/model/todoInterface';
import { UuidService } from 'src/app/service/uuid.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  isInEditMode : boolean = false;

  @ViewChild('todoItem') todoItemRef ! : ElementRef;
  @ViewChild('isCompleted') isCompletedRef ! : ElementRef;


  editId ! : string;

  todoArr: Itodo[] = [
    {
      todoId: "1",
      todoItem: "HTML",
      isCompleted: true
    },
    {
      todoId: "2",
      todoItem: "CSS",
      isCompleted: true
    },
    {
      todoId: "3",
      todoItem: "Javascript",
      isCompleted: false
    },
    {
      todoId: "4",
      todoItem: "ReactJs",
      isCompleted: true
    },
    {
      todoId: "5",
      todoItem: "Angular",
      isCompleted: false
    }
  ]

  constructor(private _uuidservice: UuidService) { }

ngOnInit(): void {
  
}

onAddTodo(){
  let newObj : Itodo = {
    todoId: this._uuidservice.getuuid(),
    todoItem: this.todoItemRef.nativeElement.value,
    isCompleted: this.isCompletedRef.nativeElement.value === 'yes'
  }

  this.todoArr.push(newObj)

  this.onReset()

  this._uuidservice.snackbar('Todo created successfully!!!')
}

onEditTodo(todo : Itodo){
this.todoItemRef.nativeElement.value = todo.todoItem,
this.isCompletedRef.nativeElement.value = todo.isCompleted ? 'yes' : 'no'; 

this.isInEditMode = true;

this.editId = todo.todoId;

}

onUpdateTodo(){
  let updateObj : Itodo ={
    todoId: this.editId,
    todoItem: this.todoItemRef.nativeElement.value,
    isCompleted: this.isCompletedRef.nativeElement.value === "yes"
  }

  const getInd = this.todoArr.findIndex( u => u.todoId === this.editId)

  this.todoArr[getInd] = updateObj;

  this.onReset()

  this. _uuidservice.snackbar('Todo updated successfully!!!')
}

onDeleteTodo(id : string){
  Swal.fire({
    title: 'Are you sure?',
    text: 'You want to delete this todo!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, delete it!'
  }).then((result)=> {
    if(result.isConfirmed){
      const getIndex = this.todoArr.findIndex(d => d.todoId === id)

      this.todoArr.splice(getIndex, 1)

      this._uuidservice.snackbar('Todo deleted successfully!!!')
    }
  })
  
}


onReset(){
  this.todoItemRef.nativeElement.value = '';
  this.isCompletedRef.nativeElement.value = '';

  this.isInEditMode = false;
}

onUpdateCheckbox(todo: Itodo){
  todo.isCompleted = !todo.isCompleted
  this._uuidservice.snackbar('Checkebox updated successfully!!!')
}
}
