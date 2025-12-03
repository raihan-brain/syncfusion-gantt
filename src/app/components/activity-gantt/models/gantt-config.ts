import {
  AddDialogFieldSettingsModel,
  EditSettingsModel,
  FilterSettingsModel,
  LabelSettingsModel,
  SelectionSettingsModel,
  SplitterSettingsModel,
  TaskFieldsModel,
  TimelineSettingsModel,
  ZoomTimelineSettings,
  ToolbarItem,
} from '@syncfusion/ej2-angular-gantt';
import {
  ContextMenuItemModel,
  SearchSettingsModel,
  SortSettingsModel,
} from '@syncfusion/ej2-angular-grids';

export class GanttConfig {
  width?: string = '100%';
  height?: string = '100%';

  dateFormat?: string = 'dd.MM.yyyy';
  taskMode?: string = 'Auto';

  includeWeekend?: boolean = true;
  readOnly?: boolean = false;

  enablePersistence?: boolean = false;
  enableVirtualization?: boolean = false;
  enableTimelineVirtualization?: boolean = true;
  enableVirtualMaskRow?: boolean = false;

  allowFiltering?: boolean = true;
  searchSettings?: SearchSettingsModel = {
    fields: ['taskId', 'name'],
    ignoreAccent: true,
    ignoreCase: true,
    operator: 'contains',
  };

  enableUndoRedo?: boolean = true;

  autoFocusTasks?: boolean = true;
  allowResizing?: boolean = true;
  allowSorting?: boolean = true;
  sortSettings?: SortSettingsModel = {
    columns: [{ field: 'order', direction: 'Ascending' }],
    allowUnsort: true,
  };

  allowSelection?: boolean = true;
  allowRowDragAndDrop?: boolean = true;

  taskFields?: TaskFieldsModel = {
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

  enableContextMenu?: boolean = true;
  contextMenuItems?: (ContextMenuItemModel | string)[] = [
    'TaskInformation',
    {
      text: 'Delete',
      target: '.e-content',
      id: 'delete',
      iconCss: 'e-delete',
    } as ContextMenuItemModel,
    'Add',
  ];

  editSettings?: EditSettingsModel = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: false,
    mode: 'Auto',
    newRowPosition: 'Bottom',
    allowNextRowEdit: true,
  };

  filterSettings?: FilterSettingsModel = {};

  selectionSettings?: SelectionSettingsModel = {
    cellSelectionMode: 'Flow',
    mode: 'Both',
    type: 'Single',
    enableToggle: false,
  };

  splitterSettings?: SplitterSettingsModel = {
    columnIndex: 6,
  };

  addDialogFields?: AddDialogFieldSettingsModel[] = [
    {
      type: 'General',
      headerText: 'General',
      fields: ['id', 'name', 'startDate', 'endDate', 'duration'],
    },
  ];

  toolbar?: ToolbarItem[] | any = [
    { text: 'Add', tooltipText: 'Add', id: 'customAdd', prefixIcon: 'e-add' },
    'Delete',
    'ExpandAll',
    'CollapseAll',
    {
      text: 'Today',
      tooltipText: 'Today',
      id: 'today',
      prefixIcon: 'e-timeline-today',
    },
    'ZoomIn',
    'ZoomOut',
    'ZoomToFit',
  ];

  labelSettings?: LabelSettingsModel = {
    rightLabel: 'name',
  };

  timelineSettings?: TimelineSettingsModel = {
    timelineViewMode: 'Year',
    timelineUnitSize: 66,
    topTier: { unit: 'Year', format: 'yyyy', count: 1 },
    bottomTier: { unit: 'Month', format: 'MMM', count: 1 },
    weekStartDay: 1,
    showTooltip: true,
    updateTimescaleView: true,
  };

  treeColumnIndex?: number = 3;

  zoomingLevels?: ZoomTimelineSettings[] = [
    {
      topTier: { unit: 'Year', format: 'yyyy', count: 1 },
      bottomTier: { unit: 'Month', format: 'MMM', count: 1 },
      timelineUnitSize: 33,
      level: 0,
      timelineViewMode: 'Year',
      weekStartDay: 1,
      updateTimescaleView: true,
      weekendBackground: undefined,
      showTooltip: true,
    },
    {
      topTier: { unit: 'Year', format: 'yyyy', count: 1 },
      bottomTier: { unit: 'Month', format: 'MMM', count: 1 },
      timelineUnitSize: 66,
      level: 1,
      timelineViewMode: 'Year',
      weekStartDay: 1,
      updateTimescaleView: true,
      weekendBackground: undefined,
      showTooltip: true,
    },
    {
      topTier: { unit: 'Month', format: 'MMM, yy', count: 1 },
      bottomTier: { unit: 'Week', format: 'dd', count: 1 },
      timelineUnitSize: 33,
      level: 2,
      timelineViewMode: 'Month',
      weekStartDay: 1,
      updateTimescaleView: true,
      weekendBackground: undefined,
      showTooltip: true,
    },
    {
      topTier: { unit: 'Month', format: 'MMM, yyyy', count: 1 },
      bottomTier: { unit: 'Week', format: 'dd MMM', count: 1 },
      timelineUnitSize: 66,
      level: 3,
      timelineViewMode: 'Month',
      weekStartDay: 1,
      updateTimescaleView: true,
      weekendBackground: undefined,
      showTooltip: true,
    },
    {
      topTier: { unit: 'Week', format: 'MMM dd, yyyy', count: 1 },
      bottomTier: { unit: 'Day', format: 'd', count: 1 },
      timelineUnitSize: 33,
      level: 4,
      timelineViewMode: 'Week',
      weekStartDay: 1,
      updateTimescaleView: true,
      weekendBackground: undefined,
      showTooltip: true,
    },
  ];

  private constructor(config?: GanttConfig) {
    this.width = config?.width || this.width;
    this.height = config?.height || this.height;

    this.dateFormat = config?.dateFormat || this.dateFormat;
    this.readOnly = config?.readOnly || this.readOnly;

    this.includeWeekend = config?.includeWeekend || this.includeWeekend;
    this.enablePersistence =
      config?.enablePersistence || this.enablePersistence;
    this.autoFocusTasks = config?.autoFocusTasks || this.autoFocusTasks;

    this.taskFields = config?.taskFields || this.taskFields;
    this.editSettings = config?.editSettings || this.editSettings;

    this.allowFiltering = config?.allowFiltering || this.allowFiltering;
    this.searchSettings = config?.searchSettings || this.searchSettings;

    this.allowResizing = config?.allowResizing || this.allowResizing;
    this.allowSelection = config?.allowSelection || this.allowSelection;
    this.allowSorting = config?.allowSorting || this.allowSorting;
    this.sortSettings = config?.sortSettings || this.sortSettings;
    this.allowRowDragAndDrop =
      config?.allowRowDragAndDrop || this.allowRowDragAndDrop;

    this.enableContextMenu =
      config?.enableContextMenu || this.enableContextMenu;
    this.contextMenuItems = config?.contextMenuItems || this.contextMenuItems;

    this.editSettings = config?.editSettings || this.editSettings;
    this.filterSettings = config?.filterSettings || this.filterSettings;
    this.selectionSettings =
      config?.selectionSettings || this.selectionSettings;
    this.splitterSettings = config?.splitterSettings || this.splitterSettings;

    this.toolbar = config?.toolbar || this.toolbar;
    this.labelSettings = config?.labelSettings || this.labelSettings;

    this.timelineSettings = config?.timelineSettings || this.timelineSettings;
    this.treeColumnIndex = config?.treeColumnIndex || this.treeColumnIndex;

    this.zoomingLevels = config?.zoomingLevels || this.zoomingLevels;
  }

  public static init(config?: GanttConfig): GanttConfig {
    return new GanttConfig(config);
  }
}
