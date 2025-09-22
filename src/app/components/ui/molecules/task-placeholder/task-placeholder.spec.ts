import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskPlaceholder } from './task-placeholder';

describe('TaskPlaceholder', () => {
  let component: TaskPlaceholder;
  let fixture: ComponentFixture<TaskPlaceholder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskPlaceholder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskPlaceholder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
