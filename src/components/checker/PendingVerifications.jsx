import { Eye, Clock, AlertCircle, ExternalLink } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { useTaskContext } from '../../context/TaskContext';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';

const PendingVerifications = ({ checkerName, onViewStage }) => {
  const { tasks } = useTaskContext();

  // Get all pending stages for this checker
  const getPendingStages = () => {
    const pendingStages = [];
    tasks.forEach(task => {
      task.stages.forEach((stage, index) => {
        if (
          stage.checker === checkerName &&
          stage.status === STAGE_STATUS.COMPLETED &&
          stage.checkingStatus === CHECKING_STATUS.PENDING
        ) {
          pendingStages.push({
            ...stage,
            taskId: task.taskId,
            taskCategory: task.category,
            taskSubCategory: task.subCategory,
            taskObject: task,
            stageIndex: index
          });
        }
      });
    });
    
    // Sort by deadline (urgent first)
    return pendingStages.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  };

  const pendingStages = getPendingStages();

  // Calculate days since submission
  const getDaysSinceSubmission = (lastUpdated) => {
    const today = new Date();
    const submissionDate = new Date(lastUpdated);
    const diffTime = today - submissionDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyLevel = (days) => {
    if (days >= 3) return { label: 'Critical', color: 'bg-red-100 text-red-800' };
    if (days >= 2) return { label: 'High', color: 'bg-orange-100 text-orange-800' };
    if (days >= 1) return { label: 'Medium', color: 'bg-yellow-100 text-yellow-800' };
    return { label: 'New', color: 'bg-green-100 text-green-800' };
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Pending Verifications</h2>
            <p className="text-purple-100 text-sm">
              {pendingStages.length} stage{pendingStages.length !== 1 ? 's' : ''} waiting for your review
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
            <Clock size={24} />
          </div>
        </div>
      </div>

      {/* Pending Stages List */}
      <div className="divide-y divide-gray-200">
        {pendingStages.length > 0 ? (
          pendingStages.map((stage, index) => {
            const daysSince = getDaysSinceSubmission(stage.lastUpdated);
            const urgency = getUrgencyLevel(daysSince);

            return (
              <div
                key={index}
                className={`p-5 hover:bg-gray-50 transition-colors ${
                  urgency.label === 'Critical' ? 'bg-red-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  {/* Stage Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
                        {stage.stageNumber}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-800 text-lg">
                            {stage.stageName}
                          </h3>
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${urgency.color}`}>
                            {urgency.label}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Task: <span className="font-medium">{stage.taskId}</span> | {stage.taskCategory} → {stage.taskSubCategory}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-3">
                      <div>
                        <p className="text-xs text-gray-500">Doer</p>
                        <p className="text-sm font-semibold text-gray-800">{stage.doer}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Outputs</p>
                        <p className="text-sm font-semibold text-gray-800">{stage.numberOfOutput}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Submitted</p>
                        <p className="text-sm font-semibold text-gray-800">
                          {daysSince === 0 ? 'Today' : `${daysSince} day${daysSince > 1 ? 's' : ''} ago`}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Deadline</p>
                        <p className="text-sm font-semibold text-gray-800">{stage.deadline}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Status</p>
                        <StatusBadge status={stage.checkingStatus} />
                      </div>
                    </div>

                    {/* Submission Links */}
                    <div className="flex items-center gap-3 mt-3">
                      {stage.outputLink && (
                        <a
                          href={stage.outputLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          <ExternalLink size={12} />
                          Output Link
                        </a>
                      )}
                      {stage.checklistLink && (
                        <a
                          href={stage.checklistLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-green-600 hover:text-green-800 font-medium"
                        >
                          <ExternalLink size={12} />
                          Checklist Link
                        </a>
                      )}
                    </div>

                    {/* Urgency Warning */}
                    {urgency.label === 'Critical' && (
                      <div className="mt-3 flex items-center gap-2 text-red-600 bg-red-100 px-3 py-2 rounded">
                        <AlertCircle size={16} />
                        <span className="text-sm font-medium">⚠️ Critical: Review needed urgently!</span>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => onViewStage && onViewStage(stage)}
                    className="ml-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium flex items-center gap-2 transition-colors"
                  >
                    <Eye size={16} />
                    Review
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12">
            <AlertCircle size={48} className="text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 text-lg">No pending verifications</p>
            <p className="text-gray-400 text-sm mt-2">All caught up! Check back later for new submissions</p>
          </div>
        )}
      </div>

      {/* Summary Footer */}
      {pendingStages.length > 0 && (
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="text-gray-600">
                <span className="font-semibold text-red-600">
                  {pendingStages.filter(s => getDaysSinceSubmission(s.lastUpdated) >= 3).length}
                </span> Critical
              </span>
              <span className="text-gray-600">
                <span className="font-semibold text-orange-600">
                  {pendingStages.filter(s => getDaysSinceSubmission(s.lastUpdated) === 2).length}
                </span> High Priority
              </span>
              <span className="text-gray-600">
                <span className="font-semibold text-green-600">
                  {pendingStages.filter(s => getDaysSinceSubmission(s.lastUpdated) === 0).length}
                </span> New
              </span>
            </div>
            <p className="text-gray-500">
              Average wait time: <span className="font-semibold">
                {Math.round(pendingStages.reduce((sum, s) => sum + getDaysSinceSubmission(s.lastUpdated), 0) / pendingStages.length)} days
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingVerifications;