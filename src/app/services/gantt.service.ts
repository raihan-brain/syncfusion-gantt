import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

import {
  ActivityTask,
} from '@informatiq/services-plan';

@Injectable({
  providedIn: 'root',
})
export class GanttService {
  private dataSource = new BehaviorSubject<Object[]>([]);
  public data$ = this.dataSource.asObservable();

  constructor() {}

  // Method to set initial data
  public setData(data: Object[]): void {
    this.dataSource.next(data);
  }

  // Method to get current data value
  public getCurrentData(): Object[] {
    return this.dataSource.value;
  }

  // Method to update a specific task by ID
  public updateTask(taskId: number, updatedFields: Partial<any>): void {
    const currentData = this.dataSource.value;
    const updatedData = currentData.map((task: any) =>
      task.taskId === taskId ? { ...task, ...updatedFields } : task
    );
    this.dataSource.next(updatedData);
  }

  // Method to add a new task
  public addTask(newTask: Object): void {
    const currentData = this.dataSource.value;
    this.dataSource.next([...currentData, newTask]);
  }

  // Method to delete a task by ID
  public deleteTask(taskId: number): void {
    const currentData = this.dataSource.value;
    const updatedData = currentData.filter((task: any) => task.taskId !== taskId);
    this.dataSource.next(updatedData);
  }

  // Method to upsert (update or insert) tasks
  public upsertTasks(tasksToUpsert: Object[]): void {
    const currentData = this.dataSource.value;
    const currentDataMap = new Map(currentData.map((task: any) => [task.taskId, task]));

    // Upsert each task
    tasksToUpsert.forEach((task: any) => {
      if (task.taskId !== undefined && task.taskId !== null) {
        // Update if exists, otherwise will be added
        currentDataMap.set(task.taskId, task);
      }
    });

    // Convert map back to array and emit
    const updatedData = Array.from(currentDataMap.values());
    this.dataSource.next(updatedData);
  }

  // Method to merge two datasets with upsert logic
  public mergeData(sourceData: Object[], targetData: Object[]): Object[] {
    const mergedMap = new Map();

    // Add all target data first
    targetData.forEach((task: any) => {
      if (task.taskId !== undefined && task.taskId !== null) {
        mergedMap.set(task.taskId, task);
      }
    });

    // Upsert source data (will update existing or add new)
    sourceData.forEach((task: any) => {
      if (task.taskId !== undefined && task.taskId !== null) {
        // If task exists, merge properties, otherwise add new
        if (mergedMap.has(task.taskId)) {
          const existingTask = mergedMap.get(task.taskId);
          mergedMap.set(task.taskId, { ...existingTask, ...task });
        } else {
          mergedMap.set(task.taskId, task);
        }
      }
    });

    return Array.from(mergedMap.values());
  }

  // Method to get tasks as Observable (similar to HTTP call pattern)
  public getTasks(state?: any): Observable<any> {
    return this.data$.pipe(
      map(response => ({
        result: state?.take > 0
          ? response.slice(state.skip || 0, (state.skip || 0) + state.take)
          : response,
        count: response.length
      }))
    );
  }

  private sortByPrevious = (activities: ActivityTask[]): ActivityTask[] => {
    if (!activities?.length) return [];

    // Filter out activities with null/undefined taskId
    const validActivities = activities.filter((task) => task.taskId != null);
    if (!validActivities.length) return activities;

    // Build a lookup map for faster access
    const childrenMap = new Map<number, ActivityTask[]>();

    // Populate maps
    validActivities.forEach((task) => {
      if (task.previousTaskId != null) {
        if (!childrenMap.has(task.previousTaskId)) {
          childrenMap.set(task.previousTaskId, []);
        }
        childrenMap.get(task.previousTaskId)!.push(task);
      }
    });

    // Find head tasks (no previous task or previous is parent)
    const heads = validActivities.filter(
      (t) => !t.previousTaskId || t.previousTaskId === t.parentId
    );
    if (!heads.length) return validActivities;

    const sorted: ActivityTask[] = [];
    const visited = new Set<number>();

    // Process tasks in dependency order
    const processTask = (task: ActivityTask) => {
      if (task.taskId != null && visited.has(task.taskId)) return;

      if (task.taskId != null) {
        visited.add(task.taskId);
      }
      sorted.push(task);

      // Process all children
      const children =
        task.taskId != null ? childrenMap.get(task.taskId) || [] : [];
      children.forEach((child) => processTask(child));
    };

    // Process all head tasks
    heads.forEach((head) => processTask(head));

    // Add any remaining tasks that weren't processed
    if (sorted.length < validActivities.length) {
      validActivities.forEach((task) => {
        if (task.taskId != null && !visited.has(task.taskId)) {
          sorted.push(task);
        }
      });
    }

    return sorted;
  };

  private sort = (activities: ActivityTask[]): ActivityTask[] => {
    if (!activities?.length) return activities;

    try {
      // Process hierarchical structure with recursive sorting
      const innerSort = (children: ActivityTask[]): ActivityTask[] => {
        if (!children?.length) return [];

        const sortedChildren = this.sortByPrevious(children);
        if (!sortedChildren?.length) return [];

        const result: ActivityTask[] = [];

        for (const child of sortedChildren) {
          result.push(child);

          // Find and sort children of current task
          const childrenOfChild = activities.filter(
            (t) => t.parentId === child.taskId
          );
          if (childrenOfChild?.length) {
            const sortedChildrenOfChild = innerSort(childrenOfChild);
            if (sortedChildrenOfChild?.length) {
              result.push(...sortedChildrenOfChild);
            }
          }
        }

        return result;
      };

      // Create a set of all existing task IDs
      const existingTaskIds = new Set(activities.map((t) => t.taskId));

      // check if any of the parentID does not match with the taskID and parentID is not null
      const invalidParentIds = activities.filter(
        (t) => t.parentId && !existingTaskIds.has(t.parentId)
      );
      invalidParentIds.forEach((t) => {
        t.parentId = undefined;
      });

      // Start with tasks that either have no parent or have a parent that doesn't exist
      const rootTasks = activities.filter((t) => !t.parentId);

      // const sortedTasks = innerSort([...rootTasks, ...invalidParentIds]);
      const sortedTasks = innerSort([
        ...new Map(
          [...rootTasks, ...invalidParentIds].map((task) => [task.taskId, task])
        ).values(),
      ]);

      // Make sure no tasks were lost (handle orphaned tasks with non-existing parents)
      if (sortedTasks.length < activities.length) {
        const sortedIds = new Set(sortedTasks.map((t) => t.taskId));
        const missingTasks = activities.filter((t) => !sortedIds.has(t.taskId));
        // Append missing tasks (orphaned tasks with non-existing parents) to ensure no tasks are lost.
        // These tasks are not sorted further because their relative order is undefined.
        sortedTasks.push(...missingTasks);
      }

      // Assign order index to each task
      sortedTasks.forEach((task, index) => {
        task.order = index;
      });

      return sortedTasks;
    } catch (error) {
      console.error('Error during task sorting:', error);
      return activities;
    }
  };
}
