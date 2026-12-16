import { Injectable } from '@angular/core';
import { Todo } from '../Todo';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
   todos: Todo[] = [
    {
      sno: 1,
      title: "Learn Angular",
      desc: "Complete basics of components and modules",
      active: true
    },
    {
      sno: 2,
      title: "Build Todo App",
      desc: "Create a CRUD todo app using Angular",
      active: true
    },
    {
      sno: 3,
      title: "Practice TypeScript",
      desc: "Understand interfaces, classes, and types",
      active: false
    },
    {
      sno: 4,
      title: "Prepare for Interview",
      desc: "Revise Java and Spring Boot concepts",
      active: true
    }
  ];

  constructor() { }
}
