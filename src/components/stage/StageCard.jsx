import { Lock, Unlock, Clock, Target, User, CheckCircle } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { STAGE_STATUS } from '../../utils/constants';

const StageCard = ({ stage, taskId, onClick, isClickable = true }) => {
  const isLocked = stage.status === STAGE_STATUS.LOCKED;
  const isCompleted = stage.checkingStatus === 'Approved';

  return (
    <div
      onClick={isClickable && !isLocked ? onClick : undefined}
      className={`border rounded-lg p-4 transition-all ${
        isLocked
          ? 'bg-gray-100 border-gray-300 cursor-not-allowed opacity-60'
          : isCompleted
          ? 'bg-green-50 border-green-300 hover:shadow-md cursor-pointer'
          : 'bg-white border-gray-300 hover:shadow-md cursor-pointer hover:border-blue-400'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
              isCompleted
                ? 'bg-green-600'
                : isLocked
                ? 'bg-gray-400'
                : 'bg-blue-600'
            }`}
          >
            {isCompleted ? <CheckCircle size={20} /> : stage.stageNumber}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-lg">
              {stage.stageName}
            </h3>
            <p className="text-xs text-gray-500">Stage {stage.stageNumber}</p>
          </div>
        </div>
        
        {/* Lock/Unlock Icon */}
        <div className="flex flex-col items-end gap-1">
          {isLocked ? (
            <Lock size={20} className="text-gray-400" />
          ) : (
            <Unlock size={20} className="text-green-600" />
          )}
          <StatusBadge status={stage.status} />
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2">
          <User size={16} className="text-blue-600" />
          <div>
            <p className="text-xs text-gray-500">Doer</p>
            <p className="text-sm font-medium text-gray-800">{stage.doer}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <User size={16} className="text-purple-600" />
          <div>
            <p className="text-xs text-gray-500">Checker</p>
            <p className="text-sm font-medium text-gray-800">{stage.checker}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Target size={16} className="text-orange-600" />
          <div>
            <p className="text-xs text-gray-500">Outputs</p>
            <p className="text-sm font-medium text-gray-800">{stage.numberOfOutput}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={16} className="text-red-600" />
          <div>
            <p className="text-xs text-gray-500">Deadline</p>
            <p className="text-sm font-medium text-gray-800">{stage.deadline}</p>
          </div>
        </div>
      </div>

      {/* Status Section */}
      <div className="pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Checking Status</p>
            <StatusBadge status={stage.checkingStatus} />
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Last Updated</p>
            <p className="text-xs font-medium text-gray-700">{stage.lastUpdated}</p>
          </div>
        </div>
      </div>

      {/* Locked Message */}
      {isLocked && (
        <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-center">
          <p className="text-xs text-yellow-800 font-medium">
            🔒 Unlock after previous stage approval
          </p>
        </div>
      )}
    </div>
  );
};

export default StageCard;