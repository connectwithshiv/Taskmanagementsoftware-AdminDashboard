import { useTaskContext } from '../context/TaskContext';
import { STAGE_STATUS, CHECKING_STATUS } from '../utils/constants';
import { calculateTaskProgress } from '../utils/stageHelpers';

export const useStageProgress = () => {
  const { tasks } = useTaskContext();

  // Calculate progress for a specific task
  const getTaskProgress = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return 0;
    return calculateTaskProgress(task.stages);
  };

  // Get stage completion status
  const getStageCompletionStatus = (taskId, stageIndex) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || !task.stages[stageIndex]) return null;
    
    const stage = task.stages[stageIndex];
    return {
      isLocked: stage.status === STAGE_STATUS.LOCKED,
      isUnlocked: stage.status === STAGE_STATUS.UNLOCKED,
      isInProgress: stage.status === STAGE_STATUS.IN_PROGRESS,
      isCompleted: stage.status === STAGE_STATUS.COMPLETED,
      isApproved: stage.checkingStatus === CHECKING_STATUS.APPROVED,
      isPending: stage.checkingStatus === CHECKING_STATUS.PENDING,
      isRejected: stage.checkingStatus === CHECKING_STATUS.REJECTED,
      needsRevision: stage.checkingStatus === CHECKING_STATUS.NEEDS_REVISION
    };
  };

  // Get overall progress statistics
  const getOverallProgress = () => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => 
      task.stages.every(s => s.checkingStatus === CHECKING_STATUS.APPROVED)
    ).length;
    
    const totalStages = tasks.reduce((sum, task) => sum + task.stages.length, 0);
    const completedStages = tasks.reduce((sum, task) => 
      sum + task.stages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length, 0
    );
    
    return {
      tasks: {
        total: totalTasks,
        completed: completedTasks,
        percentage: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
      },
      stages: {
        total: totalStages,
        completed: completedStages,
        percentage: totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0
      }
    };
  };

  // Get progress by user
  const getUserProgress = (userName, role) => {
    let userStages = [];
    
    tasks.forEach(task => {
      task.stages.forEach(stage => {
        if (role === 'doer' && stage.doer === userName) {
          userStages.push(stage);
        } else if (role === 'checker' && stage.checker === userName) {
          userStages.push(stage);
        }
      });
    });
    
    const total = userStages.length;
    const completed = userStages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length;
    const inProgress = userStages.filter(s => s.status === STAGE_STATUS.IN_PROGRESS).length;
    const pending = userStages.filter(s => 
      s.status === STAGE_STATUS.COMPLETED && s.checkingStatus === CHECKING_STATUS.PENDING
    ).length;
    
    return {
      total,
      completed,
      inProgress,
      pending,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  };

  // Track time spent on stages
  const getStageTimeAnalytics = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return null;
    
    return task.stages.map(stage => {
      const assignDate = new Date(stage.assignDate);
      const completedDate = stage.checkedDate ? new Date(stage.checkedDate) : new Date();
      const daysSpent = Math.floor((completedDate - assignDate) / (1000 * 60 * 60 * 24));
      
      return {
        stageNumber: stage.stageNumber,
        stageName: stage.stageName,
        daysSpent,
        isCompleted: stage.checkingStatus === CHECKING_STATUS.APPROVED
      };
    });
  };

  // Get bottleneck stages (taking longest time)
  const getBottleneckStages = () => {
    const allStages = [];
    
    tasks.forEach(task => {
      task.stages.forEach(stage => {
        if (stage.status !== STAGE_STATUS.LOCKED) {
          const assignDate = new Date(stage.assignDate);
          const currentDate = new Date();
          const daysActive = Math.floor((currentDate - assignDate) / (1000 * 60 * 60 * 24));
          
          allStages.push({
            taskId: task.taskId,
            stageNumber: stage.stageNumber,
            stageName: stage.stageName,
            doer: stage.doer,
            daysActive,
            status: stage.status,
            checkingStatus: stage.checkingStatus
          });
        }
      });
    });
    
    // Sort by days active (descending)
    return allStages.sort((a, b) => b.daysActive - a.daysActive).slice(0, 10);
  };

  // Get completion rate by date range
  const getCompletionRate = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    const completedInRange = tasks.filter(task => {
      const lastStage = task.stages[task.stages.length - 1];
      if (lastStage.checkedDate) {
        const checkedDate = new Date(lastStage.checkedDate);
        return checkedDate >= start && checkedDate <= end;
      }
      return false;
    });
    
    return {
      count: completedInRange.length,
      tasks: completedInRange
    };
  };

  // Predict completion date for task
  const predictCompletionDate = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return null;
    
    const remainingStages = task.stages.filter(s => 
      s.checkingStatus !== CHECKING_STATUS.APPROVED
    );
    
    // Calculate average days per stage from completed stages
    const completedStages = task.stages.filter(s => 
      s.checkingStatus === CHECKING_STATUS.APPROVED
    );
    
    let avgDaysPerStage = 2; // default
    if (completedStages.length > 0) {
      const totalDays = completedStages.reduce((sum, stage) => {
        const assignDate = new Date(stage.assignDate);
        const checkedDate = new Date(stage.checkedDate);
        return sum + Math.floor((checkedDate - assignDate) / (1000 * 60 * 60 * 24));
      }, 0);
      avgDaysPerStage = totalDays / completedStages.length;
    }
    
    const estimatedDays = remainingStages.length * avgDaysPerStage;
    const completionDate = new Date();
    completionDate.setDate(completionDate.getDate() + estimatedDays);
    
    return {
      estimatedDate: completionDate.toLocaleDateString(),
      daysRemaining: Math.ceil(estimatedDays),
      remainingStages: remainingStages.length
    };
  };

  return {
    getTaskProgress,
    getStageCompletionStatus,
    getOverallProgress,
    getUserProgress,
    getStageTimeAnalytics,
    getBottleneckStages,
    getCompletionRate,
    predictCompletionDate
  };
};

export default useStageProgress;