import React, { createContext, useContext, useState } from 'react';
import { STAGE_STATUS, CHECKING_STATUS } from '../utils/constants';
import { calculateDeadline } from '../utils/stageHelpers';

const TaskContext = createContext();

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      taskId: 'TSK-001',
      category: 'Recruitment',
      subCategory: 'Back office',
      subSubCategory: 'Work From Home',
      createdDate: new Date().toLocaleDateString(),
      progress: 0,
      stages: [
        {
          stageNumber: 1,
          stageName: 'Data Extraction',
          doer: 'Alice Smith',
          checker: 'Bob Johnson',
          numberOfOutput: 10,
          status: STAGE_STATUS.UNLOCKED,
          checkingStatus: CHECKING_STATUS.PENDING,
          outputLink: '',
          checklistLink: '',
          assignDate: new Date().toLocaleDateString(),
          deadline: calculateDeadline(2),
          lastUpdated: new Date().toLocaleDateString()
        },
        {
          stageNumber: 2,
          stageName: 'Bulk Message',
          doer: 'Charlie Brown',
          checker: 'Diana Prince',
          numberOfOutput: 10,
          status: STAGE_STATUS.LOCKED,
          checkingStatus: CHECKING_STATUS.PENDING,
          outputLink: '',
          checklistLink: '',
          assignDate: new Date().toLocaleDateString(),
          deadline: calculateDeadline(3),
          lastUpdated: new Date().toLocaleDateString()
        },
        {
          stageNumber: 3,
          stageName: 'First Call',
          doer: 'Eve Wilson',
          checker: 'Frank Castle',
          numberOfOutput: 10,
          status: STAGE_STATUS.LOCKED,
          checkingStatus: CHECKING_STATUS.PENDING,
          outputLink: '',
          checklistLink: '',
          assignDate: new Date().toLocaleDateString(),
          deadline: calculateDeadline(5),
          lastUpdated: new Date().toLocaleDateString()
        }
      ]
    }
  ]);

  const [users] = useState({
    doers: ['Alice Smith', 'Charlie Brown', 'Eve Wilson', 'John Doe', 'Jane Smith'],
    checkers: ['Bob Johnson', 'Diana Prince', 'Frank Castle', 'Grace Lee', 'Henry Kim']
  });

  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: tasks.length + 1,
      taskId: `TSK-${String(tasks.length + 1).padStart(3, '0')}`,
      createdDate: new Date().toLocaleDateString(),
      progress: 0,
      lastUpdated: new Date().toLocaleDateString()
    };
    setTasks([...tasks, newTask]);
  };

  const updateStage = (taskId, stageIndex, updatedData) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const updatedStages = [...task.stages];
        updatedStages[stageIndex] = {
          ...updatedStages[stageIndex],
          ...updatedData,
          lastUpdated: new Date().toLocaleDateString()
        };

        // Calculate task progress
        const completedStages = updatedStages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length;
        const progress = Math.round((completedStages / updatedStages.length) * 100);

        return {
          ...task,
          stages: updatedStages,
          progress,
          lastUpdated: new Date().toLocaleDateString()
        };
      }
      return task;
    }));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <TaskContext.Provider 
      value={{ 
        tasks, 
        users, 
        addTask, 
        updateStage, 
        deleteTask,
        setTasks
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};