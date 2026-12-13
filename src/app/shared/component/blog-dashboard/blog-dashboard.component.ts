
import { Component, OnInit } from '@angular/core';
import {Iblog} from 'src/app/model/blog'
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-blog-dashboard',
  templateUrl: './blog-dashboard.component.html',
  styleUrls: ['./blog-dashboard.component.scss']
})
export class BlogDashboardComponent implements OnInit {

  editblog! :Iblog;

  blogsArr:Array<Iblog> = [
    {
      blogId:"123",
      title:"Angular",
      content: "Learn Angular components and data binding",
      isCompleted:false
    },

    {
      blogId:"124",
      title:"JavaScript",
      content: "Learn variable functions and arrays",
      isCompleted:true
    },

    {
      blogId:"125",
      title:"TypeScript",
      content: "Learn typescript, interface",
      isCompleted:false
    },

  ]

  constructor(private SnackbarService: SnackbarService) { }

  ngOnInit(): void {
  }

  //Create
  OntodoAdd(newTodoObj:Iblog){
    this.blogsArr.unshift(newTodoObj);
    this.SnackbarService.showsnackBar("Blog created successfully!!!")
  }

  //Edit
  onEditTodo(todo:Iblog){
    this.editblog ={...todo};
  }

  //delete
  onRemovetodo(id:string){
    let index=this.blogsArr.findIndex(t=>t.blogId===id)
    this.blogsArr.splice(index, 1)
    this.SnackbarService.showsnackBar("Blog removed successfully")
  }

  //update
  Updatetodo(Updateblog:Iblog){
    let index=this.blogsArr.findIndex(t=>t.blogId===Updateblog.blogId)
    this.blogsArr[index]= Updateblog;
    this.SnackbarService.showsnackBar("Blog updated successfully")
  }

}
