import {Component, InjectionToken} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {
  MatExpansionModule,
} from '@angular/material/expansion';
import {Drawer} from './components/drawer/drawer';
import {Toolbar} from './components/toolbar/toolbar';

import {HttpClient, HttpClientModule} from '@angular/common/http';
import TodosDisplayer from './domain/todos-displayer';
import {TodoAdapterService} from './adapters/todo-adapter-service';
import IDisplayTodos from './domain/ports/i-display-todos';
import IManageTodos from './domain/ports/i-manage-todos';
import {Environment} from '@angular/cli/lib/config/workspace-schema';
import {Sidenav} from './components/sidenav/sidenav';
import IManageBoards from './domain/ports/i-manage-boards';
import {BoardAdapterService} from './adapters/board-adapter-service';
import IDisplayBoards from './domain/ports/i-display-boards';
import BoardsDisplayer from './domain/boards-displayer';

export const IDISPLAY_TODOS = new InjectionToken<IDisplayTodos>('IDisplayTodos');
export const IMANAGE_TODOS = new InjectionToken<IManageTodos>('IManageTodos');

export const IDISPLAY_BOARDS = new InjectionToken<IDisplayBoards>('IDisplayBoards')
export const IMANAGE_BOARDS = new InjectionToken<IManageBoards>('IManageBoards');


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatExpansionModule, Drawer, Toolbar, HttpClientModule, Sidenav],
  providers: [
    {provide: IDISPLAY_TODOS, useClass: TodosDisplayer},
    {provide: IDISPLAY_BOARDS, useClass: BoardsDisplayer},

    // adapter
    {
      provide: IMANAGE_TODOS, useClass: TodoAdapterService,
    },
    {
      provide: IMANAGE_BOARDS, useClass: BoardAdapterService,
    }],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'angular-todo';
}
