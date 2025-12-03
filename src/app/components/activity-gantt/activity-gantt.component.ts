import { Component, OnInit, ViewChild } from '@angular/core';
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
import { GanttConfig } from './models/gantt-config';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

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
  @ViewChild('gantt')
  public gantt: GanttComponent | null = null;

  public data?: object[];
  public ganttConfig?: GanttConfig;
  public eventMarkers?: object[];
  public toolbar: ToolbarItem[] = [];

  constructor(private ganttService: GanttService) {}

  ngOnInit(): void {
    this.data = GanttData;

    // Initialize gantt config
    this.ganttConfig = GanttConfig.init({});

    // Initialize toolbar
    this.toolbar = this.ganttConfig.toolbar;

    // Initialize event markers
    this.eventMarkers = [
      {
        day: new Date(),
        label: 'Today',
        cssClass: 'e-custom-event-marker',
      },
    ];
  }

  // Event handlers
  public actionBegin(args: ActionBeginArgs): void {
    switch (args.requestType?.toLowerCase()) {
      case 'beforeopenadddialog':
        this.onBeforeOpenAddDialog(args);
        return;
      case 'beforeopeneditdialog':
        this.onBeforeOpenEditDialog(args);
        return;
      case 'beforeadd':
        this.onBeforeAdd(args);
        return;
      case 'beforesave':
        this.onBeforeSave(args);
        return;
      default:
        console.log(
          `Action begin (requestType: ${args.requestType}, action: ${args.action})`
        );
    }
  }

  public actionComplete(args: ActionCompleteArgs): void {
    switch (args.requestType?.toLowerCase()) {
      case 'add':
        this.onAfterAdd(args);
        return;
      case 'save':
        this.onAfterSave(args);
        return;
      case 'delete':
        this.onAfterDelete(args);
        return;
      case 'refresh':
        this.gantt?.fitToProject();
        return;
      default:
        console.log(
          `Action complete (requestType: ${args.requestType}, action: ${args.action})`
        );
    }
  }

  public onDataBound(event: any): void {
    console.log('Data bound', event);
    // Zoom to fit whenever data is loaded
    if (
      this.gantt &&
      this.data &&
      Array.isArray(this.data) &&
      this.data.length > 0
    ) {
      this.gantt.fitToProject();
    }
  }

  public onToolbarClick(event: ClickEventArgs): void {
    switch (event.item.id) {
      case 'today':
        this.onTodayClicked(event);
        break;
      case 'customAdd':
        this.gantt?.openAddDialog();
        break;
    }
  }

  public onContextMenuClick(args: ContextMenuClickEventArgs): void {
    if (args.item.id === 'delete') {
      const activity = (args.rowData as IGanttData)?.taskData;
      console.log('Delete clicked:', activity);
      // Implement your delete logic here
    }
  }

  public onRowDrop(event: RowDropEventArgs): void {
    console.log('Row drop:', event);
    // Implement your row drop logic here
  }

  public onCellEdit(event: CellEditArgs): void {
    console.log('Cell edit:', event);
    // Implement your cell edit logic here
  }

  public onExpanding(event: ICollapsingEventArgs): void {
    console.log('Expanding:', event);
  }

  public onCollapsing(event: ICollapsingEventArgs): void {
    console.log('Collapsing:', event);
  }

  private onTodayClicked(event: ClickEventArgs): void {
    this.gantt?.scrollToDate(new Date().toDateString());
  }

  private onBeforeOpenAddDialog(event: ActionBeginArgs): void {
    console.log('Before open add dialog:', event);
  }

  private onBeforeOpenEditDialog(event: ActionBeginArgs): void {
    console.log('Before open edit dialog:', event);
  }

  private onBeforeAdd(event: ActionBeginArgs): void {
    console.log('Before add:', event);
  }

  private onBeforeSave(event: ActionBeginArgs): void {
    console.log('Before save:', event);
  }

  private onAfterAdd(event: ActionCompleteArgs): void {
    console.log('After add:', event);
  }

  private onAfterSave(event: ActionCompleteArgs): void {
    console.log('After save:', event);
  }

  private onAfterDelete(event: ActionCompleteArgs): void {
    console.log('After delete:', event);
  }
}
