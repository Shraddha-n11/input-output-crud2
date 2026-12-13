import { Component, OnInit } from '@angular/core';
import {Itodo} from 'src/app/model/todo'
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  constructor(
    private SnackbarService:SnackbarService
  ) { }

  edittodo! :Itodo;

  todosArr: Array<Itodo>=[
    {
      todoId:"123",
      todoItem:"HTML",
      isCompleted:true
    },

     {
      todoId:"124",
      todoItem:"CSS",
      isCompleted:true
    },

     {
      todoId:"125",
      todoItem:"JS",
      isCompleted:true
    },

     {
      todoId:"126",
      todoItem:"MongoDB",
      isCompleted:true
    }

  ]


  ngOnInit(): void {
  }

  //Create
  OntodoAdd(newTodoObj:Itodo){
    this.todosArr.unshift(newTodoObj);
    this.SnackbarService.showsnackBar("Todo list created successfully!!!")
  }

  //Edit
  onEditTodo(todo:Itodo){
    this.edittodo ={...todo};

  }

  //delete

  onRemovetodo(id:string){
    let index=this.todosArr.findIndex(t=>t.todoId===id)
    this.todosArr.splice(index, 1)
    this.SnackbarService.showsnackBar("Todo removed successfully")
  }

  //update
  Updatetodo(Updatetodo:Itodo){
    let index=this.todosArr.findIndex(t=>t.todoId===Updatetodo.todoId)
    this.todosArr[index]= Updatetodo;
        this.SnackbarService.showsnackBar("Todo updated successfully")


  }

}
