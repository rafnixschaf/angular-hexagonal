import {Component, inject} from '@angular/core';
import {IDISPLAY_TODOS} from '../../app';

@Component({
  selector: 'app-content',
  imports: [],
  templateUrl: './content.html',
  styleUrl: './content.css'
})
export class Content {

  public todosDisplayer = inject(IDISPLAY_TODOS);


  ngOnInit(): void {
    this.todosDisplayer.getTodoList().subscribe();
  }

}
