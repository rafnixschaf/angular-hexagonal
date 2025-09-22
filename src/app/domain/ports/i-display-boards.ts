import {Board} from '../models/board';
import {Observable} from 'rxjs';


export default interface IDisplayBoards {
  boards: Board[];

  getBoards(): Observable<void>;

  createBoard(name: string): Observable<void>;
}
