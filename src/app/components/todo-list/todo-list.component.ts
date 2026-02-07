import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo, TodoStatus } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  protected readonly TodoStatus = TodoStatus;
  
  todos: Todo[] = [
    {
      id: crypto.randomUUID(),
      title: 'לקנות חלב',
      date: new Date(2026, 1, 10),
      status: TodoStatus.NotDone
    },
    {
      id: crypto.randomUUID(),
      title: 'לעבוד על הפרויקט',
      date: new Date(2026, 1, 8),
      status: TodoStatus.InProgress
    },
    {
      id: crypto.randomUUID(),
      title: 'לרוץ 5 ק"מ',
      date: new Date(2026, 0, 30),
      status: TodoStatus.Done
    }
  ];

  newTodo: Todo = this.initializeNewTodo();
  editingTodoId: string | undefined;

  initializeNewTodo(): Todo {
    return {
      id: '',
      title: '',
      date: '',
      status: TodoStatus.NotDone
    };
  }

  addTodo(): void {
    if (this.newTodo.title.trim() && this.newTodo.date) {
      const todo: Todo = {
        id: crypto.randomUUID(),
        title: this.newTodo.title,
        date: new Date(this.newTodo.date),
        status: TodoStatus.NotDone
      };
      this.todos.push(todo);
      this.newTodo = this.initializeNewTodo();
    }
  }

  isDatePassed(date: any): boolean {
    if (!date) return false;
    const todoDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return todoDate < today;
  }

  updateStatus(index: number, status: TodoStatus): void {
    this.todos[index].status = status;
  }

  toggleEditTodo(index: number): void {
    if (this.editingTodoId === this.todos[index].id) {
      this.editingTodoId = undefined;
    } else {
      this.editingTodoId = this.todos[index].id;
    }
  }

  saveTodoDate(todo: Todo): void {
    if (todo.date) {
      todo.date = new Date(todo.date);
    }
  }

  deleteTodo(index: number): void {
    this.todos.splice(index, 1);
  }

  getStatusIcon(status: TodoStatus): string {
    switch (status) {
      case TodoStatus.Done:
        return '✔';
      case TodoStatus.InProgress:
        return '⏳';
      case TodoStatus.NotDone:
        return '❌';
      default:
        return '';
    }
  }

  isEvenIndex(index: number): boolean {
    return (index + 1) % 2 === 0;
  }

  isLastTodo(index: number): boolean {
    return index === this.todos.length - 1;
  }

  isButtonDisabled(index: number, status: TodoStatus): boolean {
    return this.todos[index].status === status;
  }

  isEditingTodo(index: number): boolean {
    return this.editingTodoId === this.todos[index].id;
  }
}
