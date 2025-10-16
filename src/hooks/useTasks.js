import { useTaskContext } from '../context/TaskContext';
import { STAGE_STATUS, CHECKING_STATUS } from '../utils/constants';

export const useTasks = () => {
  const { tasks, addTask, updateStage, deleteTask, setTasks } = useTaskContext();

  // Get task by ID
  const getTaskById = (taskId) => {
    return tasks.find(task => task.id === taskId);
  };

  // Get tasks by category
  const getTasksByCategory = (category) => {
    return tasks.filter(task => task.category === category);
  };

  // Get tasks by status
  const getTasksByStatus = (status) => {
    return tasks.filter(task => {
      const taskStatus = calculateTaskStatus(task);
      return taskStatus === status;
    });
  };

  // Calculate overall task status
  const calculateTaskStatus = (task) => {
    const allApproved = task.stages.every(
      stage => stage.checkingStatus === CHECKING_STATUS.APPROVED
    );
    const hasInProgress = task.stages.some(
      stage => stage.status === STAGE_STATUS.IN_PROGRESS
    );
    const hasPending = task.stages.some(
      stage => stage.status === STAGE_STATUS.COMPLETED && 
      stage.checkingStatus === CHECKING_STATUS.PENDING
    );

    if (allApproved) return 'Completed';
    if (hasPending) return 'Pending Review';
    if (hasInProgress) return 'In Progress';
    return 'Not Started';
  };

  // Get active tasks (not completed)
  const getActiveTasks = () => {
    return tasks.filter(task => {
      const allApproved = task.stages.every(
        stage => stage.checkingStatus === CHECKING_STATUS.APPROVED
      );
      return !allApproved;
    });
  };

  // Get completed tasks
  const getCompletedTasks = () => {
    return tasks.filter(task => {
      return task.stages.every(
        stage => stage.checkingStatus === CHECKING_STATUS.APPROVED
      );
    });
  };

  // Get overdue tasks
  const getOverdueTasks = () => {
    const today = new Date();
    return tasks.filter(task => {
      return task.stages.some(stage => {
        const deadline = new Date(stage.deadline);
        return deadline < today && 
          stage.checkingStatus !== CHECKING_STATUS.APPROVED;
      });
    });
  };

  // Get tasks assigned to user
  const getTasksForUser = (userName, role) => {
    return tasks.filter(task => {
      return task.stages.some(stage => {
        if (role === 'doer') return stage.doer === userName;
        if (role === 'checker') return stage.checker === userName;
        return false;
      });
    });
  };

  // Get task statistics
  const getTaskStatistics = () => {
    return {
      total: tasks.length,
      active: getActiveTasks().length,
      completed: getCompletedTasks().length,
      overdue: getOverdueTasks().length,
      avgProgress: tasks.reduce((sum, t) => sum + t.progress, 0) / (tasks.length || 1)
    };
  };

  // Create new task with stages
  const createTask = (taskData) => {
    addTask(taskData);
  };

  // Update task stage
  const updateTaskStage = (taskId, stageIndex, updates) => {
    updateStage(taskId, stageIndex, updates);
  };

  // Delete task
  const removeTask = (taskId) => {
    deleteTask(taskId);
  };

  // Bulk update tasks
  const bulkUpdateTasks = (updates) => {
    setTasks(prevTasks => 
      prevTasks.map(task => {
        const update = updates.find(u => u.id === task.id);
        return update ? { ...task, ...update.data } : task;
      })
    );
  };

  return {
    tasks,
    getTaskById,
    getTasksByCategory,
    getTasksByStatus,
    getActiveTasks,
    getCompletedTasks,
    getOverdueTasks,
    getTasksForUser,
    getTaskStatistics,
    calculateTaskStatus,
    createTask,
    updateTaskStage,
    removeTask,
    bulkUpdateTasks
  };
};

export default useTasks;