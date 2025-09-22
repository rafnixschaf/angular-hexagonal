import IDisplayBoards from './ports/i-display-boards';
import {inject, Injectable} from '@angular/core';
import {Board} from './models/board';
import {IMANAGE_BOARDS} from '../app';
import {map, Observable} from 'rxjs';

@Injectable()
export default class BoardsDisplayer implements IDisplayBoards {
  boards: Board[] = [];

  private _boardManager = inject(IMANAGE_BOARDS);

  getBoards(): Observable<void> {
    return this._boardManager.getBoards().pipe(map(boards => {
      this.boards = boards;
    }))
  }

  createBoard(name: string): Observable<void> {
    return this._boardManager.createBoard(name).pipe();
  }
}
