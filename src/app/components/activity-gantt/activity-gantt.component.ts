import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
  RowSelectEventArgs,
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
  imports: [GanttModule, CommonModule, FormsModule],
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
  public selectedRecord: any = null;
  public showUpdatePanel: boolean = false;
  public updateForm = {
    taskId: 0,
    name: '',
    startDate: '',
    endDate: '',
    duration: 0,
    progress: 0,
  };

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

  public onRowSelected(event: RowSelectEventArgs): void {
    this.selectedRecord = event.data;
    const taskData = (event.data as IGanttData)?.taskData as any;
    if (taskData) {
      this.updateForm = {
        taskId: taskData.taskId,
        name: taskData.name,
        startDate: this.formatDate(taskData.startDate),
        endDate: this.formatDate(taskData.endDate),
        duration: taskData.duration,
        progress: taskData.progress,
      };
      this.showUpdatePanel = true;
    }
  }

  public updateRecord(): void {
    if (!this.gantt || !this.selectedRecord) return;

    const index = this.gantt.flatData.findIndex(
      (item: any) => item.taskData.taskId === this.updateForm.taskId
    );

    if (index !== -1) {
      const updatedData = {
        taskId: this.updateForm.taskId,
        name: this.updateForm.name,
        startDate: new Date(this.updateForm.startDate),
        endDate: new Date(this.updateForm.endDate),
        duration: this.updateForm.duration,
        progress: this.updateForm.progress,
      };

      // Update using updateRecordByIndex
      this.gantt.updateRecordByIndex(index, updatedData);

      // Alternative: Update using updateRecordByID
      // this.gantt.updateRecordByID(updatedData);

      console.log('Record updated:', updatedData);
      this.closeUpdatePanel();
    }
  }

  public closeUpdatePanel(): void {
    this.showUpdatePanel = false;
    this.selectedRecord = null;
    this.gantt?.clearSelection();
  }

  private formatDate(date: any): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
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
