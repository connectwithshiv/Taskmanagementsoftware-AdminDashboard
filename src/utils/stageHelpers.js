export const calculateDeadline = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

export const isStageUnlocked = (stages, currentStageIndex) => {
  if (currentStageIndex === 0) return true; // First stage is always unlocked
  
  const previousStage = stages[currentStageIndex - 1];
  return previousStage.checkingStatus === 'Approved';
};

export const getNextUnlockedStage = (stages) => {
  return stages.findIndex((stage, index) => {
    if (index === 0) return stage.status !== 'Completed';
    return isStageUnlocked(stages, index) && stage.status !== 'Completed';
  });
};

export const calculateTaskProgress = (stages) => {
  const completedStages = stages.filter(s => s.checkingStatus === 'Approved').length;
  return Math.round((completedStages / stages.length) * 100);
};

export const canMoveToNextStage = (currentStage) => {
  return currentStage.checkingStatus === 'Approved';
};