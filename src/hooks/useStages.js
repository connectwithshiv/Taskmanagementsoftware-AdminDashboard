import { useStageContext } from '../context/StageContext';
import { useTaskContext } from '../context/TaskContext';
import { STAGE_STATUS, CHECKING_STATUS } from '../utils/constants';
import { isStageUnlocked, getNextUnlockedStage, calculateTaskProgress } from '../utils/stageHelpers';

export const useStages = () => {
  const { updateStageStatus, unlockNextStage, checkStageUnlocked } = useStageContext();
  const { tasks, setTasks } = useTaskContext();

  // Get all stages for a specific task
  const getStagesByTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    return task ? task.stages : [];
  };

  // Get stage by task and stage index
  const getStage = (taskId, stageIndex) => {
    const task = tasks.find(t => t.id === taskId);
    return task?.stages[stageIndex];
  };

  // Get all stages assigned to a user
  const getStagesForUser = (userName, role) => {
    const userStages = [];
    tasks.forEach(task => {
      task.stages.forEach((stage, index) => {
        if (role === 'doer' && stage.doer === userName) {
          userStages.push({ ...stage, taskId: task.id, stageIndex: index, task });
        } else if (role === 'checker' && stage.checker === userName) {
          userStages.push({ ...stage, taskId: task.id, stageIndex: index, task });
        }
      });
    });
    return userStages;
  };

  // Get pending stages for checker
  const getPendingStagesForChecker = (checkerName) => {
    const pendingStages = [];
    tasks.forEach(task => {
      task.stages.forEach((stage, index) => {
        if (
          stage.checker === checkerName &&
          stage.status === STAGE_STATUS.COMPLETED &&
          stage.checkingStatus === CHECKING_STATUS.PENDING
        ) {
          pendingStages.push({ ...stage, taskId: task.id, stageIndex: index, task });
        }
      });
    });
    return pendingStages;
  };

  // Get active stages for doer
  const getActiveStagesForDoer = (doerName) => {
    const activeStages = [];
    tasks.forEach(task => {
      task.stages.forEach((stage, index) => {
        if (
          stage.doer === doerName &&
          (stage.status === STAGE_STATUS.UNLOCKED || stage.status === STAGE_STATUS.IN_PROGRESS)
        ) {
          activeStages.push({ ...stage, taskId: task.id, stageIndex: index, task });
        }
      });
    });
    return activeStages;
  };

  // Update stage data
  const updateStage = (taskId, stageIndex, updates) => {
    updateStageStatus(tasks, setTasks, taskId, stageIndex, updates);
  };

  // Submit stage for checking
  const submitStageForChecking = (taskId, stageIndex, outputData) => {
    updateStageStatus(tasks, setTasks, taskId, stageIndex, {
      status: STAGE_STATUS.COMPLETED,
      checkingStatus: CHECKING_STATUS.PENDING,
      outputLink: outputData.outputLink,
      checklistLink: outputData.checklistLink,
      submittedDate: new Date().toLocaleDateString()
    });
  };

  // Approve stage
  const approveStage = (taskId, stageIndex, feedback) => {
    updateStageStatus(tasks, setTasks, taskId, stageIndex, {
      checkingStatus: CHECKING_STATUS.APPROVED,
      checkerFeedback: feedback,
      checkedDate: new Date().toLocaleDateString()
    });
  };

  // Reject stage
  const rejectStage = (taskId, stageIndex, feedback) => {
    updateStageStatus(tasks, setTasks, taskId, stageIndex, {
      status: STAGE_STATUS.UNLOCKED,
      checkingStatus: CHECKING_STATUS.REJECTED,
      checkerFeedback: feedback,
      checkedDate: new Date().toLocaleDateString()
    });
  };

  // Request revision
  const requestRevision = (taskId, stageIndex, feedback) => {
    updateStageStatus(tasks, setTasks, taskId, stageIndex, {
      status: STAGE_STATUS.UNLOCKED,
      checkingStatus: CHECKING_STATUS.NEEDS_REVISION,
      checkerFeedback: feedback,
      checkedDate: new Date().toLocaleDateString()
    });
  };

  // Check if stage is unlocked
  const isUnlocked = (taskId, stageIndex) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return false;
    return checkStageUnlocked(task.stages, stageIndex);
  };

  // Get next unlocked stage for a task
  const getNextStage = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return null;
    const nextIndex = getNextUnlockedStage(task.stages);
    return nextIndex !== -1 ? task.stages[nextIndex] : null;
  };

  // Get stage statistics for a user
  const getStageStatistics = (userName, role) => {
    const userStages = getStagesForUser(userName, role);
    
    return {
      total: userStages.length,
      pending: userStages.filter(s => 
        s.status === STAGE_STATUS.UNLOCKED || 
        s.status === STAGE_STATUS.IN_PROGRESS
      ).length,
      completed: userStages.filter(s => 
        s.checkingStatus === CHECKING_STATUS.APPROVED
      ).length,
      inReview: userStages.filter(s => 
        s.status === STAGE_STATUS.COMPLETED && 
        s.checkingStatus === CHECKING_STATUS.PENDING
      ).length,
      rejected: userStages.filter(s => 
        s.checkingStatus === CHECKING_STATUS.REJECTED
      ).length
    };
  };

  // Get overdue stages
  const getOverdueStages = (userName, role) => {
    const userStages = getStagesForUser(userName, role);
    const today = new Date();
    
    return userStages.filter(stage => {
      const deadline = new Date(stage.deadline);
      return deadline < today && stage.checkingStatus !== CHECKING_STATUS.APPROVED;
    });
  };

  // Calculate task progress
  const getTaskProgress = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return 0;
    return calculateTaskProgress(task.stages);
  };

  return {
    getStagesByTask,
    getStage,
    getStagesForUser,
    getPendingStagesForChecker,
    getActiveStagesForDoer,
    updateStage,
    submitStageForChecking,
    approveStage,
    rejectStage,
    requestRevision,
    isUnlocked,
    getNextStage,
    getStageStatistics,
    getOverdueStages,
    getTaskProgress
  };
};

export default useStages;