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

  constructor(private ganttService: GanttService) {}

  ngOnInit(): void {
    this.data = GanttData;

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
}
