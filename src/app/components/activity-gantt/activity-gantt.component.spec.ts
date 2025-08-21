import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityGanttComponent } from './activity-gantt.component';

describe('ActivityGanttComponent', () => {
  let component: ActivityGanttComponent;
  let fixture: ComponentFixture<ActivityGanttComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityGanttComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActivityGanttComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
