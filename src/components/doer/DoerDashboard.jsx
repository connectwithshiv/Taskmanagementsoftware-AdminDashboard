import { useState } from 'react';
import { Target, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import StageCard from '../stage/StageCard';
import StageDoerView from '../stage/StageDoerView';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';

const DoerDashboard = ({ doerName = 'Alice Smith' }) => {
  const { tasks } = useTaskContext();
  const [selectedStage, setSelectedStage] = useState(null);
  const [viewMode, setViewMode] = useState('all'); // 'all', 'active', 'pending', 'completed'

  // Filter stages assigned to this doer
  const getMyStages = () => {
    const myStages = [];
    tasks.forEach(task => {
      task.stages.forEach((stage, index) => {
        if (stage.doer === doerName) {
          myStages.push({
            ...stage,
            taskId: task.taskId,
            taskCategory: `${task.category} → ${task.subCategory}`,
            taskObject: task,
            stageIndex: index
          });
        }
      });
    });
    return myStages;
  };

  const myStages = getMyStages();

  const filterStages = (stages) => {
    switch (viewMode) {
      case 'active':
        return stages.filter(s => s.status === STAGE_STATUS.IN_PROGRESS || s.status === STAGE_STATUS.UNLOCKED);
      case 'pending':
        return stages.filter(s => s.status === STAGE_STATUS.COMPLETED && s.checkingStatus === CHECKING_STATUS.PENDING);
      case 'completed':
        return stages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED);
      default:
        return stages;
    }
  };

  const filteredStages = filterStages(myStages);

  // Calculate statistics
  const stats = {
    total: myStages.length,
    active: myStages.filter(s => s.status === STAGE_STATUS.IN_PROGRESS || s.status === STAGE_STATUS.UNLOCKED).length,
    pending: myStages.filter(s => s.status === STAGE_STATUS.COMPLETED && s.checkingStatus === CHECKING_STATUS.PENDING).length,
    completed: myStages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length
  };

  const handleStageClick = (stage) => {
    if (stage.status !== STAGE_STATUS.LOCKED) {
      setSelectedStage(stage);
    }
  };

  if (selectedStage) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <StageDoerView
            task={selectedStage.taskObject}
            stageIndex={selectedStage.stageIndex}
            onClose={() => setSelectedStage(null)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Doer Dashboard</h1>
              <p className="text-gray-600">Welcome back, <span className="font-semibold">{doerName}</span></p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg">
              <Target size={20} />
              <span className="font-semibold">{stats.active} Active Tasks</span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Stages</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <Target className="text-blue-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active</p>
                <p className="text-3xl font-bold text-gray-800">{stats.active}</p>
              </div>
              <TrendingUp className="text-orange-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Check</p>
                <p className="text-3xl font-bold text-gray-800">{stats.pending}</p>
              </div>
              <Clock className="text-yellow-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-gray-800">{stats.completed}</p>
              </div>
              <CheckCircle className="text-green-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            {[
              { key: 'all', label: 'All Stages', count: stats.total },
              { key: 'active', label: 'Active', count: stats.active },
              { key: 'pending', label: 'Pending Check', count: stats.pending },
              { key: 'completed', label: 'Completed', count: stats.completed }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setViewMode(tab.key)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === tab.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label} <span className="ml-1">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stages Grid */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">My Stages</h2>
          
          {filteredStages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStages.map((stage, index) => (
                <div key={index}>
                  <div className="mb-2">
                    <p className="text-xs font-semibold text-gray-600">
                      Task: {stage.taskId}
                    </p>
                    <p className="text-xs text-gray-500">{stage.taskCategory}</p>
                  </div>
                  <StageCard
                    stage={stage}
                    taskId={stage.taskId}
                    onClick={() => handleStageClick(stage)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <AlertCircle size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 text-lg">No stages found</p>
              <p className="text-gray-400 text-sm mt-2">
                {viewMode === 'all' 
                  ? 'You have no assigned stages yet'
                  : `No ${viewMode} stages at the moment`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoerDashboard;