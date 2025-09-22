import {Injectable} from '@angular/core';
import IManageBoards from '../domain/ports/i-manage-boards';
import {map, Observable, of} from 'rxjs';
import {Board} from '../domain/models/board';
import {Todo} from '../domain/models/todo';
import {HttpClient, HttpHeaders} from '@angular/common/http';


@Injectable()
export class BoardAdapterService implements IManageBoards {

  private baseUrl: string = 'api/boards';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) {
  }

  getBoards(): Observable<Board[]> {
    const fakeBoards: Board[] = [
      {
        id: 1,
        name: 'To Do',
        tasks: [
          {id: 5, title: 'Task 1', description: 'Erstelle ein Mockup'},
          {id: 6, title: 'Task 2', description: 'API Anbindung prüfen'}
        ]
      },
      {
        id: 2,
        name: 'In Progress',
        tasks: [
          {id: 7, title: 'Task 3', description: 'Feature entwickeln'}
        ]
      },
      {
        id: 3,
        name: 'Done',
        tasks: [
          {id: 8, title: 'Task 4', description: 'Review abgeschlossen'}
        ]
      }
    ]

    return of(fakeBoards);
  }

  createBoard(name: string): Observable<void> {
    return this.http.post<Todo>(this.baseUrl, name, this.httpOptions).pipe(map(() => {
    }))
  }
}
