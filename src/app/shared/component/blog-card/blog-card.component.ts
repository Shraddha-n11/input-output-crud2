
import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Iblog } from 'src/app/model/blog';

@Component({
  selector: 'app-blog-card',
  templateUrl: './blog-card.component.html',
  styleUrls: ['./blog-card.component.scss']
})
export class BlogCardComponent implements OnInit {

   @Input() blogs!: Iblog[];

   @Output() emitNewblog: EventEmitter<Iblog> = new EventEmitter<Iblog>();

   @Output() Removeblog:EventEmitter<string>=new EventEmitter<string>()

   constructor() { }

   ngOnInit(): void {
   }

   // Edit
   onEditTodo(todo: Iblog) {
     this.emitNewblog.emit(todo);
   }

   //delete
   onRemovetodo(Id:string){
     let getconfirm=confirm("are you sure to remove")
     if(getconfirm)
       this.Removeblog.emit(Id)

   }

}
