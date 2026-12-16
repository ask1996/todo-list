import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../Todo';

@Component({
  selector: 'app-add-todos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-todos.component.html',
  styleUrl: './add-todos.component.css'
})
export class AddTodosComponent implements OnInit {
    @Output() todoAdd: EventEmitter<Todo> = new EventEmitter();
    title: string = '';   // ✅ initialize
    desc: string = '';    // ✅ initialize
  ngOnInit(): void {
    
  }
  constructor(){

  }
  onSubmit(){
    const todo:Todo = {
      sno: 8,
      title: this.title,
      desc: this.desc,
      active: true
    }
    console.log(todo);
    this.todoAdd.emit(todo);
  }
}
