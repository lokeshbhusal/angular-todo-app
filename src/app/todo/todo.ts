import { Component, OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../models/todo.model';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent implements OnInit  {

  newTodo: string = '';
  todos: Todo[] = [];

  todoToDeleteId: number | null = null;

  ngOnInit(): void {
  this.loadTodos();
} 
  addTodo() {
    if (this.newTodo.trim() === '') return;

    this.todos.push({
      id: Date.now(),
      title: this.newTodo,
      completed: false
    });

    this.newTodo = '';
    this.saveTodos();

  }

  askDelete(id: number) {
    this.todoToDeleteId = id;
  }

  confirmDelete() {
    if (this.todoToDeleteId === null) return;

    this.todos = this.todos.filter(
      todo => todo.id !== this.todoToDeleteId
    );

    this.todoToDeleteId = null;
    this.saveTodos();

  }

  cancelDelete() {
    this.todoToDeleteId = null;
  }

  private saveTodos() {
  localStorage.setItem('todos', JSON.stringify(this.todos));
}

private loadTodos() {
  const storedTodos = localStorage.getItem('todos');
  if (storedTodos) {
    this.todos = JSON.parse(storedTodos);
  } 
}
toggleTodo(todo: Todo) {
  todo.completed = !todo.completed;
  this.saveTodos();
}



}
