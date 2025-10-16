import { useState } from 'react';
import { Eye, Trash2, Edit, ChevronDown, ChevronUp } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { useTaskContext } from '../../context/TaskContext';

const TaskOverviewTable = ({ onViewTask, onEditTask }) => {
  const { tasks, deleteTask } = useTaskContext();
  const [expandedTaskId, setExpandedTaskId] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'taskId', direction: 'asc' });

  const toggleExpand = (taskId) => {
    setExpandedTaskId(expandedTaskId === taskId ? null : taskId);
  };

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortConfig.key === 'progress') {
      return sortConfig.direction === 'asc' ? a.progress - b.progress : b.progress - a.progress;
    }
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleDelete = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Table Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Task Overview</h2>
        <p className="text-sm text-gray-600 mt-1">
          Total Tasks: <span className="font-semibold">{tasks.length}</span>
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                <button onClick={() => handleSort('taskId')} className="flex items-center gap-1 hover:text-gray-900">
                  Task ID
                  {sortConfig.key === 'taskId' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Stages
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                <button onClick={() => handleSort('progress')} className="flex items-center gap-1 hover:text-gray-900">
                  Progress
                  {sortConfig.key === 'progress' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Created
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedTasks.map((task) => (
              <>
                {/* Main Task Row */}
                <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleExpand(task.id)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {expandedTaskId === task.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      {task.taskId}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <p className="font-semibold text-gray-800">{task.category}</p>
                      <p className="text-gray-600">{task.subCategory} → {task.subSubCategory}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold text-gray-700">
                      {task.stages.length} Stages
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{task.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {task.createdDate}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onViewTask && onViewTask(task)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => onEditTask && onEditTask(task)}
                        className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-md transition-colors"
                        title="Edit Task"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete Task"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Expanded Stage Details */}
                {expandedTaskId === task.id && (
                  <tr>
                    <td colSpan="6" className="px-4 py-4 bg-gray-50">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-700 mb-3">Stage Details:</h4>
                        {task.stages.map((stage, index) => (
                          <div
                            key={index}
                            className="bg-white p-4 rounded-md border border-gray-200 shadow-sm"
                          >
                            <div className="grid grid-cols-6 gap-4 items-center">
                              <div>
                                <p className="text-xs text-gray-500">Stage</p>
                                <p className="font-semibold text-gray-800">
                                  {stage.stageNumber}. {stage.stageName}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Doer</p>
                                <p className="text-sm text-gray-800">{stage.doer}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Checker</p>
                                <p className="text-sm text-gray-800">{stage.checker}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Outputs</p>
                                <p className="text-sm font-semibold text-gray-800">{stage.numberOfOutput}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Status</p>
                                <StatusBadge status={stage.status} />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Checking</p>
                                <StatusBadge status={stage.checkingStatus} />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {tasks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No tasks created yet</p>
          <p className="text-gray-400 text-sm mt-2">Create your first task to get started</p>
        </div>
      )}
    </div>
  );
};

export default TaskOverviewTable;