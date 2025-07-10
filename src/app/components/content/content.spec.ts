import {ComponentFixture, TestBed} from '@angular/core/testing';

import {Content} from './content';
import IDisplayTodos from '../../domain/ports/i-display-todos';
import {of} from 'rxjs';
import {IDISPLAY_TODOS} from '../../app';

describe('Content', () => {
  let component: Content;
  let fixture: ComponentFixture<Content>;
  let todosDisplayerSpy: jasmine.SpyObj<IDisplayTodos>

  beforeEach(async () => {
    todosDisplayerSpy = jasmine.createSpyObj<IDisplayTodos>('IDisplayTodos', ['getTodoList', 'createTodo'])
    todosDisplayerSpy.getTodoList.and.returnValue(of(void 0));
    await TestBed.configureTestingModule({
      imports: [Content],
      providers: [
        {provide: IDISPLAY_TODOS, useValue: todosDisplayerSpy}
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Content);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
