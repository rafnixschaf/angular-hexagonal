import IManageTodos from '../domain/ports/i-manage-todos';
import {Injectable} from '@angular/core';
import {Todo} from '../domain/models/todo';
import {catchError, map, Observable, of} from 'rxjs';
import {HttpClient, HttpHeaders} from '@angular/common/http';

@Injectable()
export class TodoAdapterService implements IManageTodos {

  private baseUrl: string = 'api/todos';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) {
  }

  getTodos(): Observable<Todo[]> {
    const fakeTodos: Todo[] = [
      {
        id: 1,
        name: 'Ermöglicht registrierten Nutzern das Bearbeiten ihres Namens, Profilbilds und Passworts über das Benutzerprofil. '
      },
      {id: 2, name: 'Beim Login ohne Internetverbindung wird keine klare Fehlermeldung angezeigt.'},
      {id: 3, name: 'Automatisierung des Deployments in die Staging-Umgebung'}
    ];

    return of(fakeTodos);
    // return this.http.get<Todo[]>(this.baseUrl).pipe(catchError(this.handleError()))
  }


  createTodo(name: string): Observable<void> {
    return this.http.post<Todo>(this.baseUrl, name, this.httpOptions).pipe(map(() => {
    }))
  }

  private handleError() {
    return (error: any): Observable<any> => {
      throw new Error(error.body.error || 'Server error');
    }
  }
}
