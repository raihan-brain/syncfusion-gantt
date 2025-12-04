import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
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
import { GanttNewData } from './data/new-data';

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

  public data$?: Observable<object[]>;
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
    plannedWorkload: 0,
    hasChildren: false,
  };

  constructor(private ganttService: GanttService) {}

  ngOnInit(): void {
    // Set initial data in service
    this.ganttService.setData(GanttData);
    // this.ganttService.setData(GanttNewData);

    // Get data as Observable
    this.data$ = this.ganttService.getTasks();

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
    if (this.gantt && this.data$) {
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

    // Prevent editing workload for parent tasks
    if (
      event.columnName === 'plannedWorkload' &&
      event.rowData &&
      event.rowData.hasChildRecords
    ) {
      event.cancel = true;
      console.log(
        'Cannot edit workload for parent tasks - it is calculated from children'
      );
    }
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
        plannedWorkload: taskData.plannedWorkload || 0,
        hasChildren: taskData.hasChildren || false,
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
      const currentTaskData = this.gantt.flatData[index].taskData as any;

      const updatedData: any = {
        taskId: this.updateForm.taskId,
        name: this.updateForm.name,
        startDate: new Date(this.updateForm.startDate),
        endDate: new Date(this.updateForm.endDate),
        duration: this.updateForm.duration,
        progress: this.updateForm.progress,
      };

      // Update workload only for child tasks (non-parent tasks)
      if (!this.updateForm.hasChildren) {
        updatedData.plannedWorkload = this.updateForm.plannedWorkload;
        updatedData.workload = {
          ...currentTaskData.workload,
          total: {
            planned: this.updateForm.plannedWorkload,
            actual: currentTaskData.workload?.total?.actual || 0,
          },
        };
      }

      // Update using updateRecordByIndex with performance measurement
      const startTime = performance.now();
      this.gantt.updateRecordByIndex(index, updatedData);
      const endTime = performance.now();
      const timeTaken = endTime - startTime;

      console.log(
        `updateRecordByIndex execution time: ${timeTaken.toFixed(3)} ms`
      );

      // If workload was updated, recalculate parent workloads
      if (!this.updateForm.hasChildren) {
        this.calculateParentWorkload(currentTaskData);
      }

      console.log('Record updated:', updatedData);
      this.closeUpdatePanel();
    }
  }

  /**
   * Calculate and update parent workload by aggregating all children workloads
   * This method recursively updates all parent tasks up the hierarchy
   */
  private calculateParentWorkload(childTask: any): void {
    if (!this.gantt || !childTask.parentId) return;

    const parentIndex = this.gantt.flatData.findIndex(
      (item: any) => item.taskData.taskId === childTask.parentId
    );

    if (parentIndex === -1) return;

    const parentTaskData = this.gantt.flatData[parentIndex].taskData as any;
    const parentRecord = this.gantt.flatData[parentIndex] as any;

    // Get all children of this parent
    const children = parentRecord.childRecords || [];

    // Calculate total planned and actual workload from all children
    let totalPlannedWorkload = 0;
    let totalActualWorkload = 0;

    children.forEach((child: any) => {
      const childData = child.taskData;
      totalPlannedWorkload += childData.plannedWorkload || 0;
      totalActualWorkload += childData.actualWorkload || 0;
    });

    // Update parent workload
    const updatedParentData = {
      taskId: parentTaskData.taskId,
      plannedWorkload: totalPlannedWorkload,
      actualWorkload: totalActualWorkload,
      workload: {
        ...parentTaskData.workload,
        total: {
          planned: totalPlannedWorkload,
          actual: totalActualWorkload,
        },
      },
    };

    this.gantt.updateRecordByIndex(parentIndex, updatedParentData);

    console.log(
      `Parent workload updated: Task ${
        parentTaskData.taskId
      }, Planned: ${totalPlannedWorkload.toFixed(2)}`
    );

    // Recursively update grandparent if exists
    if (parentTaskData.parentId) {
      this.calculateParentWorkload(parentTaskData);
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
    // console.log('Before save:', event);
  }

  private onAfterAdd(event: ActionCompleteArgs): void {
    console.log('After add:', event);
  }

  private onAfterSave(event: ActionCompleteArgs): void {
    console.log('After save:', event);

    // If workload was updated via inline edit, recalculate parent workload
    if (
      event.data &&
      event.modifiedRecords &&
      event.modifiedRecords.length > 0
    ) {
      const modifiedTask = event.data as any;

      // Check if plannedWorkload was modified
      if (modifiedTask && modifiedTask.taskData) {
        const taskData = modifiedTask.taskData;

        // Update the workload object to match plannedWorkload
        if (taskData.plannedWorkload !== undefined && !taskData.hasChildren) {
          const updatedWorkload = {
            taskId: taskData.taskId,
            workload: {
              ...taskData.workload,
              total: {
                planned: taskData.plannedWorkload || 0,
                actual: taskData.workload?.total?.actual || 0,
              },
            },
          };

          // Update the record to sync workload object
          // this.gantt?.updateRecordByID(updatedWorkload);

          // Recalculate parent workload
          if (taskData.parentId) {
            // this.calculateParentWorkload(taskData);
          }
        }
      }
    }
  }

  private onAfterDelete(event: ActionCompleteArgs): void {
    console.log('After delete:', event);
  }

  // Method to update datasource and emit new data
  public updateDataSource(): void {
    console.log('🔄 Updating datasource...');
    // Get current data
    const currentData = this.ganttService.getCurrentData();

    // Create updated data - for demo, we'll update progress of all tasks
    const updatedData = currentData.map((task: any) => ({
      ...task,
      progress: Math.min(100, (task.progress || 0) + 10), // Increase progress by 10%
      // You can modify any other fields here
      lastModified: new Date().toISOString(),
    }));

    // Update the datasource - this will emit new data to the Observable
    this.ganttService.setData(updatedData);
  }

  // Method to update a specific task
  public updateSpecificTask(): void {
    console.log('🔄 Updating specific task...');
    this.ganttService.updateTask(66, {
      progress: 75,
      name: 'Updated Task Name - ' + new Date().toLocaleTimeString(),
    });
    this.ganttService.updateTask(101, {
      progress: 75,
      name: 'Updated Task Name - ' + new Date().toLocaleTimeString(),
    });
    this.ganttService.updateTask(68, {
      progress: 75,
      name: 'Updated Task Name - ' + new Date().toLocaleTimeString(),
    });
  }

  // Method to add a new task to datasource
  public addNewTask(): void {
    console.log('➕ Adding new task...');
    const newTask = {
      id: crypto.randomUUID(),
      taskId: Date.now(),
      name: `New Task - ${new Date().toLocaleTimeString()}`,
      startDate: new Date(),
      endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      duration: 5,
      progress: 0,
      parentId: null,
    };

    this.ganttService.addTask(newTask);
  }

  // Method to delete a specific task by ID
  public deleteSpecificTask(): void {
    console.log('🗑️ Deleting task with ID 12...');

    // Delete task with taskId 12
    this.ganttService.deleteTask(12);
  }

  // Method to merge/upsert GanttData into GanttNewData
  public mergeGanttData(): void {
    console.log('🔀 Merging GanttData into current datasource...');
    const currentData = this.ganttService.getCurrentData();
    const mergedData = this.ganttService.mergeData(GanttNewData, currentData);

    this.ganttService.setData(mergedData);

    console.log(`📊 Total tasks after merge: ${mergedData.length}`);
    console.log(`📥 Source data count (GanttData): ${GanttData.length}`);
    console.log(`📦 Target data count (before merge): ${currentData.length}`);
  }
}

export class FormatTwoDecimal {
  /**
   * Formats a given number to two decimal places rounding.
   *
   * @param {number} value - The number to be formatted.
   * @returns {string} - The formatted number as a string with two decimal places.
   */
  public static formatTwoDecimals(value: number): string {
    return value.toFixed(2);
  }
}
