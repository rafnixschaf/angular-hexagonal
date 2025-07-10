import { TestBed } from '@angular/core/testing';
import TodosDisplayer from './todos-displayer';
import { of } from 'rxjs';
import IManageTodos from './ports/i-manage-todos';
import { Todo } from './models/todo';

// Mock implementation for IManageTodos
const mockTodoManager: Partial<IManageTodos> = {
  getTodos: jasmine.createSpy('getTodos'),
  createTodo: jasmine.createSpy('createTodo'),
};

describe('TodosDisplayer', () => {
  let todosDisplayer: TodosDisplayer;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TodosDisplayer,
        { provide: 'IManageTodos', useValue: mockTodoManager },
      ],
    });
    todosDisplayer = TestBed.inject(TodosDisplayer);
  });

  it('should be created', () => {
    expect(todosDisplayer).toBeTruthy();
  });

  describe('getTodoList', () => {
    it('should retrieve the list of todos and populate the `todos` property', (done: DoneFn) => {
      const mockTodos: Todo[] = [{ id: 1, name: 'Todo 1' }] as Todo[];
      mockTodoManager.getTodos = jasmine.createSpy().and.returnValue(of(mockTodos));

      todosDisplayer.getTodoList().subscribe(() => {
        expect(todosDisplayer.todos).toEqual(mockTodos);
        expect(mockTodoManager.getTodos).toHaveBeenCalled();
        done();
      });
    });
  });

  describe('createTodo', () => {
    it('should call `createTodo` on the `IManageTodos` dependency', (done: DoneFn) => {
      const todoName = 'New Todo';
      mockTodoManager.createTodo = jasmine.createSpy().and.returnValue(of(null));

      todosDisplayer.createTodo(todoName).subscribe(() => {
        expect(mockTodoManager.createTodo).toHaveBeenCalledWith(todoName);
        done();
      });
    });
  });
});