import {Observable} from 'rxjs';
import {Todo} from '../models/todo';

export default interface IDisplayTodos {
  todos: Todo[]

  getTodoList(): Observable<void>

  createTodo(name: string): Observable<void>
}
