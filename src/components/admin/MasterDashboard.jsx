import React, { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import Button from '../common/Button';
import StatusBadge from '../common/StatusBadge';
import TaskCreationWizard from './TaskCreationWizard';
import TaskOverviewTable from './TaskOverviewTable';

const MasterDashboard = () => {
  const { tasks, deleteTask } = useTaskContext();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [expandedTaskId, setExpandedTaskId] = useState(null);

  const toggleExpand = (taskId) => {
    setExpandedTaskId(expandedTaskId === taskId ? null : taskId);
  };

  const getTotalStages = () => {
    return tasks.reduce((sum, task) => sum + task.stages.length, 0);
  };

  const getCompletedStages = () => {
    return tasks.reduce((sum, task) => {
      return sum + task.stages.filter(s => s.checkingStatus === 'Approved').length;
    }, 0);
  };

  const getPendingStages = () => {
    return tasks.reduce((sum, task) => {
      return sum + task.stages.filter(s => s.checkingStatus === 'Pending').length;
    }, 0);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Master Department Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage all multi-stage tasks and workflows</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          + Create Multi-Stage Task
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow">
          <p className="text-sm opacity-90">Total Tasks</p>
          <p className="text-3xl font-bold mt-1">{tasks.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow">
          <p className="text-sm opacity-90">Total Stages</p>
          <p className="text-3xl font-bold mt-1">{getTotalStages()}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow">
          <p className="text-sm opacity-90">Completed Stages</p>
          <p className="text-3xl font-bold mt-1">{getCompletedStages()}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-lg shadow">
          <p className="text-sm opacity-90">Pending Stages</p>
          <p className="text-3xl font-bold mt-1">{getPendingStages()}</p>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white rounded-lg shadow">
            {/* Task Header */}
            <div className="p-4 border-b flex items-center justify-between cursor-pointer hover:bg-gray-50"
                 onClick={() => toggleExpand(task.id)}>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-gray-800">{task.taskId}</h3>
                  <div className="text-sm text-gray-600">
                    {task.category} → {task.subCategory} → {task.subSubCategory}
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-sm text-gray-500">
                    {task.stages.length} Stages
                  </span>
                  <span className="text-sm text-gray-500">
                    Created: {task.createdDate}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{task.progress}%</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="danger"
                  className="text-xs px-3 py-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Are you sure you want to delete this task?')) {
                      deleteTask(task.id);
                    }
                  }}
                >
                  Delete
                </Button>
                <span className="text-gray-400">
                  {expandedTaskId === task.id ? '▼' : '▶'}
                </span>
              </div>
            </div>

            {/* Expanded Stages Table */}
            {expandedTaskId === task.id && (
              <div className="p-4">
                <TaskOverviewTable task={task} />
              </div>
            )}
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 mb-4">No tasks created yet</p>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              Create Your First Task
            </Button>
          </div>
        )}
      </div>

      {/* Task Creation Wizard Modal */}
      <TaskCreationWizard
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
};

export default MasterDashboard;