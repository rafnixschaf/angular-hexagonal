import {ComponentFixture, TestBed} from '@angular/core/testing';

import {Board} from './board';
import IDisplayTodos from '../../domain/ports/i-display-todos';
import {of} from 'rxjs';
import {IDISPLAY_TODOS} from '../../app';

describe('Content', () => {
  let component: Board;
  let fixture: ComponentFixture<Board>;
  let todosDisplayerSpy: jasmine.SpyObj<IDisplayTodos>

  beforeEach(async () => {
    todosDisplayerSpy = jasmine.createSpyObj<IDisplayTodos>('IDisplayTodos', ['getTodoList', 'createTodo'])
    todosDisplayerSpy.getTodoList.and.returnValue(of(void 0));
    await TestBed.configureTestingModule({
      imports: [Board],
      providers: [
        {provide: IDISPLAY_TODOS, useValue: todosDisplayerSpy}
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Board);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
