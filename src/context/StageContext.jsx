import React, { createContext, useContext, useState } from 'react';
import { STAGE_STATUS, CHECKING_STATUS } from '../utils/constants';
import { isStageUnlocked, calculateTaskProgress } from '../utils/stageHelpers';

const StageContext = createContext();

export const useStageContext = () => {
  const context = useContext(StageContext);
  if (!context) {
    throw new Error('useStageContext must be used within StageProvider');
  }
  return context;
};

export const StageProvider = ({ children }) => {
  const updateStageStatus = (tasks, setTasks, taskId, stageIndex, updates) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const updatedStages = [...task.stages];
        updatedStages[stageIndex] = {
          ...updatedStages[stageIndex],
          ...updates,
          lastUpdated: new Date().toLocaleDateString()
        };

        // Auto-unlock next stage if current stage is approved
        if (updates.checkingStatus === CHECKING_STATUS.APPROVED && stageIndex < updatedStages.length - 1) {
          updatedStages[stageIndex + 1].status = STAGE_STATUS.UNLOCKED;
        }

        return {
          ...task,
          stages: updatedStages,
          progress: calculateTaskProgress(updatedStages),
          lastUpdated: new Date().toLocaleDateString()
        };
      }
      return task;
    }));
  };

  const unlockNextStage = (tasks, setTasks, taskId, currentStageIndex) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId && currentStageIndex < task.stages.length - 1) {
        const updatedStages = [...task.stages];
        updatedStages[currentStageIndex + 1].status = STAGE_STATUS.UNLOCKED;
        return { ...task, stages: updatedStages };
      }
      return task;
    }));
  };

  const checkStageUnlocked = (stages, stageIndex) => {
    return isStageUnlocked(stages, stageIndex);
  };

  return (
    <StageContext.Provider 
      value={{ 
        updateStageStatus, 
        unlockNextStage, 
        checkStageUnlocked 
      }}
    >
      {children}
    </StageContext.Provider>
  );
};