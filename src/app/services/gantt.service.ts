import { Injectable } from '@angular/core';

import {
  ActivityTask,
  ActivityTaskQueryParameters,
  ActivityTaskService,
} from '@informatiq/services-plan';

@Injectable({
  providedIn: 'root',
})
export class GanttService {
  constructor() {}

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
