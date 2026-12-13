
import { Component, OnInit, ViewChild, Output, Input, EventEmitter, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iblog } from 'src/app/model/blog';

@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.scss']
})
export class BlogFormComponent implements OnInit {

  isInEditMode: boolean = false;

  @Output() updateblogObj = new EventEmitter<Iblog>();

  @ViewChild('blogForm') blogForm!: NgForm;

  @Input() onEditBlog!: Iblog;

  @Output() newblogObj = new EventEmitter<Iblog>();

  constructor() { }

  ngOnInit(): void {
  }

  // ngOnChanges
  ngOnChanges(changes: SimpleChanges): void {

    if (changes['onEditBlog'] && changes['onEditBlog'].currentValue) {

      let editblog = changes['onEditBlog'].currentValue;

      this.blogForm.form.patchValue(editblog);

      this.isInEditMode = true;
    }
  }

  // Create
  OntoAdd() {

    if (this.blogForm.invalid) {
      this.blogForm.form.markAllAsTouched();
      return;
    }

    if (this.isInEditMode) {
      this.Updateblog();
    }
    else {

      let val = this.blogForm.form.value;

      let newblog: Iblog = {
        title: val.title,
        content: val.content,
        blogId: Date.now().toString(),
        isCompleted: val.isCompleted === true || val.isCompleted === 'true'
      };

      this.newblogObj.emit(newblog);

      this.blogForm.resetForm();
    }
  }

  // Update Todo
  Updateblog() {

    let val = this.blogForm.form.value;

    let updateobj: Iblog = {
      title: val.title,
      content: val.content,
      isCompleted: val.isCompleted === 'true' || val.isCompleted === true,
      blogId: this.onEditBlog.blogId
    };

    this.updateblogObj.emit(updateobj);

    this.blogForm.resetForm();
    this.isInEditMode = false;
  }

}
