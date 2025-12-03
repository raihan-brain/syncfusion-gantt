import { Component, OnInit } from '@angular/core';
import {
  ActionBeginArgs,
  ActionCompleteArgs,
  CellEditArgs,
  CellSelectingEventArgs,
  ColumnModel,
  ContextMenuClickEventArgs,
  ContextMenuOpenEventArgs,
  ContextMenuService,
  DayMarkersService,
  EditService,
  FilterService,
  GanttComponent,
  GanttModule,
  ICollapsingEventArgs,
  IGanttData,
  RecordDoubleClickEventArgs,
  ResizeService,
  RowDDService,
  RowDropEventArgs,
  SelectionService,
  SortService,
  ToolbarItem,
  ToolbarService,
  VirtualScrollService,
  ZoomEventArgs,
} from '@syncfusion/ej2-angular-gantt';
import { GanttService } from '../../services/gantt.service';
import { GanttData } from './data/data';

@Component({
  selector: 'app-activity-gantt',
  imports: [GanttModule],
  providers: [
    EditService,
    SortService,
    SelectionService,
    ToolbarService,
    ContextMenuService,
    RowDDService,
    ResizeService,
    VirtualScrollService,
    DayMarkersService,
  ],
  templateUrl: './activity-gantt.component.html',
  styleUrl: './activity-gantt.component.css',
})
export class ActivityGanttComponent implements OnInit {
  public data?: object[];
  public taskSettings?: object;
  public splitterSettings?: object;
  public sortSettings?: object;
  public taskMode?: string;
  public validateManualTasksOnLinking?: boolean;

  constructor(private ganttService: GanttService) {}

  ngOnInit(): void {
    this.data = GanttData;

    // Set task mode to Auto for automatic parent-child date calculation
    this.taskMode = 'Auto';

    // Optional: Enable validation for manual tasks if you switch to Manual mode
    this.validateManualTasksOnLinking = true;

    this.taskSettings = {
      id: 'taskId',
      name: 'name',
      startDate: 'startDate',
      endDate: 'endDate',
      progress: 'progress',
      duration: 'duration',
      parentID: 'parentId',
      dependency: 'predecessor',
      expandState: 'isExpand',
      milestone: 'milestone',
    };
    this.splitterSettings = {
      position: '75%',
    };

    this.sortSettings = {
      columns: [{ field: 'order', direction: 'Ascending' }],
      allowUnsort: true,
    };
  }

  // Event handlers for custom date calculation
  public actionBegin(args: ActionBeginArgs): void {
    if (args.requestType === 'beforeSave') {
      // Custom logic to calculate parent dates based on children
      this.calculateParentDates(args.data);
    }
  }

  public actionComplete(args: ActionCompleteArgs): void {
    if (args.requestType === 'save') {
      // Handle post-save operations
      console.log('Task updated:', args.data);
    }
  }

  private calculateParentDates(task: any): void {
    // Custom logic to calculate parent start/end dates
    // based on children start/end dates
    if (task.hasChildren) {
      // Implement your custom calculation logic here
      // This will depend on your specific business requirements
    }
  }
}
