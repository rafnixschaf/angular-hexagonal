import {Observable} from 'rxjs';
import {Todo} from '../models/todo';

export default interface IManageTodos {
  getTodos(): Observable<Todo[]>

  createTodo(name: string): Observable<void>
}
