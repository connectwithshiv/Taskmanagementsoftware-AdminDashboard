import { CheckCircle, Circle, Lock } from 'lucide-react';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';

const StageProgressBar = ({ stages }) => {
  const getStageStatus = (stage) => {
    if (stage.checkingStatus === CHECKING_STATUS.APPROVED) return 'completed';
    if (stage.status === STAGE_STATUS.LOCKED) return 'locked';
    if (stage.status === STAGE_STATUS.IN_PROGRESS) return 'active';
    if (stage.status === STAGE_STATUS.COMPLETED) return 'checking';
    return 'pending';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Task Progress</h3>
      
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-0 w-full h-1 bg-gray-200" />
        <div
          className="absolute top-6 left-0 h-1 bg-green-600 transition-all duration-500"
          style={{
            width: `${(stages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length / stages.length) * 100}%`
          }}
        />

        {/* Stages */}
        <div className="relative flex justify-between">
          {stages.map((stage, index) => {
            const status = getStageStatus(stage);
            
            return (
              <div key={index} className="flex flex-col items-center flex-1">
                {/* Stage Circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold z-10 transition-all ${
                    status === 'completed'
                      ? 'bg-green-600 text-white ring-4 ring-green-200'
                      : status === 'active'
                      ? 'bg-blue-600 text-white ring-4 ring-blue-200 animate-pulse'
                      : status === 'checking'
                      ? 'bg-yellow-500 text-white ring-4 ring-yellow-200'
                      : status === 'locked'
                      ? 'bg-gray-300 text-gray-500'
                      : 'bg-white border-2 border-gray-300 text-gray-600'
                  }`}
                >
                  {status === 'completed' ? (
                    <CheckCircle size={24} />
                  ) : status === 'locked' ? (
                    <Lock size={20} />
                  ) : (
                    stage.stageNumber
                  )}
                </div>

                {/* Stage Info */}
                <div className="mt-3 text-center max-w-24">
                  <p
                    className={`text-sm font-semibold ${
                      status === 'completed'
                        ? 'text-green-700'
                        : status === 'active' || status === 'checking'
                        ? 'text-blue-700'
                        : 'text-gray-500'
                    }`}
                  >
                    {stage.stageName}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {status === 'completed'
                      ? '✓ Approved'
                      : status === 'checking'
                      ? '⏳ Checking'
                      : status === 'active'
                      ? '📝 In Progress'
                      : status === 'locked'
                      ? '🔒 Locked'
                      : '⏸ Pending'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-green-600">
              {stages.filter(s => s.checkingStatus === CHECKING_STATUS.APPROVED).length}
            </p>
            <p className="text-xs text-gray-600 mt-1">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">
              {stages.filter(s => s.status === STAGE_STATUS.IN_PROGRESS).length}
            </p>
            <p className="text-xs text-gray-600 mt-1">In Progress</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600">
              {stages.filter(s => s.status === STAGE_STATUS.COMPLETED && s.checkingStatus === CHECKING_STATUS.PENDING).length}
            </p>
            <p className="text-xs text-gray-600 mt-1">Checking</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-600">
              {stages.filter(s => s.status === STAGE_STATUS.LOCKED).length}
            </p>
            <p className="text-xs text-gray-600 mt-1">Locked</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StageProgressBar;