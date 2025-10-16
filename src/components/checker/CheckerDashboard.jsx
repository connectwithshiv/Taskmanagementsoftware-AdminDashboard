import { useState } from 'react';
import { ClipboardCheck, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import StageCard from '../stage/StageCard';
import StageCheckerView from '../stage/StageCheckerView';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';

const CheckerDashboard = ({ checkerName = 'Bob Johnson' }) => {
  const { tasks } = useTaskContext();
  const [selectedStage, setSelectedStage] = useState(null);
  const [viewMode, setViewMode] = useState('pending'); // 'pending', 'all', 'approved', 'rejected'

  // Filter stages assigned to this checker
  const getMyStages = () => {
    const myStages = [];
    tasks.forEach(task => {
      task.stages.forEach((stage, index) => {
        if (stage.checker === checkerName) {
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
      case 'pending':
        return stages.filter(s => s.status === STAGE_STATUS.COMPLETED && s.checkingStatus === CHECKING_STATUS.PENDING);
      case 'approved':
        return stages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED);
      case 'rejected':
        return stages.filter(s => s.checkingStatus === CHECKING_STATUS.REJECTED || s.checkingStatus === CHECKING_STATUS.NEEDS_REVISION);
      default:
        return stages;
    }
  };

  const filteredStages = filterStages(myStages);

  // Calculate statistics
  const stats = {
    total: myStages.length,
    pending: myStages.filter(s => s.status === STAGE_STATUS.COMPLETED && s.checkingStatus === CHECKING_STATUS.PENDING).length,
    approved: myStages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length,
    rejected: myStages.filter(s => s.checkingStatus === CHECKING_STATUS.REJECTED || s.checkingStatus === CHECKING_STATUS.NEEDS_REVISION).length
  };

  const handleStageClick = (stage) => {
    if (stage.status === STAGE_STATUS.COMPLETED) {
      setSelectedStage(stage);
    }
  };

  if (selectedStage) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <StageCheckerView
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
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Checker Dashboard</h1>
              <p className="text-gray-600">Welcome back, <span className="font-semibold">{checkerName}</span></p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-lg">
              <ClipboardCheck size={20} />
              <span className="font-semibold">{stats.pending} Pending Checks</span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Stages</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <ClipboardCheck className="text-purple-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-gray-800">{stats.pending}</p>
              </div>
              <Clock className="text-orange-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Approved</p>
                <p className="text-3xl font-bold text-gray-800">{stats.approved}</p>
              </div>
              <CheckCircle className="text-green-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Rejected</p>
                <p className="text-3xl font-bold text-gray-800">{stats.rejected}</p>
              </div>
              <XCircle className="text-red-600" size={32} />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            {[
              { key: 'pending', label: 'Pending', count: stats.pending },
              { key: 'all', label: 'All Stages', count: stats.total },
              { key: 'approved', label: 'Approved', count: stats.approved },
              { key: 'rejected', label: 'Rejected', count: stats.rejected }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setViewMode(tab.key)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === tab.key
                    ? 'bg-purple-600 text-white'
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
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Verification Queue</h2>
          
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
                    isClickable={stage.status === STAGE_STATUS.COMPLETED}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <AlertTriangle size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 text-lg">No stages found</p>
              <p className="text-gray-400 text-sm mt-2">
                {viewMode === 'pending' 
                  ? 'No pending verifications at the moment'
                  : `No ${viewMode} stages to display`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckerDashboard;