import {inject, Injectable} from '@angular/core';
import IDisplayTodos from './ports/i-display-todos';
import {Todo} from './models/todo';
import {map, Observable} from 'rxjs';
import {IMANAGE_TODOS} from '../app';


@Injectable()
export default class TodosDisplayer implements IDisplayTodos {

  todos: Todo[] = [];

  private _todoManager = inject(IMANAGE_TODOS)


  getTodoList(): Observable<void> {
    return this._todoManager.getTodos().pipe(map(todos => {
      this.todos = todos
    }))
  }

  createTodo(name: string): Observable<void> {
    return this._todoManager.createTodo(name).pipe();
  }
}
