import {Component, inject} from '@angular/core';
import {IDISPLAY_BOARDS, IDISPLAY_TODOS} from '../../app';
import {Todos} from '../ui/molecules/todos/todos';
import {CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';
import {TaskPlaceholder} from '../ui/molecules/task-placeholder/task-placeholder';

@Component({
  selector: 'app-board',
  imports: [
    Todos,
    CdkDropList,
    CdkDrag,
    TaskPlaceholder
  ],
  templateUrl: './board.html',
  styleUrl: './board.css'
})
export class Board {

  public todosDisplayer = inject(IDISPLAY_TODOS);
  public boardsDisplayer = inject(IDISPLAY_BOARDS);


  ngOnInit(): void {
    this.todosDisplayer.getTodoList().subscribe();
    this.boardsDisplayer.getBoards().subscribe();
  }

  drop(event: CdkDragDrop<any[]>, targetBoardId: number) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }

  get connectedDropLists(): string[] {
    return this.boardsDisplayer.boards?.map(b => 'list-' + b.id) ?? [];
  }


}
