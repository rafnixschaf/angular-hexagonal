import {Observable} from 'rxjs';
import {Board} from '../models/board';

export default interface IManageBoards {
  getBoards(): Observable<Board[]>;

  createBoard(name: string): Observable<void>;
}
