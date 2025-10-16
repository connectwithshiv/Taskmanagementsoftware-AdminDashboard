import { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, ExternalLink, FileText } from 'lucide-react';
import Button from '../common/Button';
import StatusBadge from '../common/StatusBadge';
import { useTaskContext } from '../../context/TaskContext';
import { useStageContext } from '../../context/StageContext';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';

const StageCheckerView = ({ task, stageIndex, onClose }) => {
  const { tasks, setTasks } = useTaskContext();
  const { updateStageStatus } = useStageContext();
  const stage = task.stages[stageIndex];
  
  const [feedback, setFeedback] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const isPending = stage.checkingStatus === CHECKING_STATUS.PENDING;
  const isCompleted = stage.status === STAGE_STATUS.COMPLETED;

  const handleApprove = async () => {
    if (window.confirm('Are you sure you want to APPROVE this stage?')) {
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      updateStageStatus(tasks, setTasks, task.id, stageIndex, {
        checkingStatus: CHECKING_STATUS.APPROVED,
        checkerFeedback: feedback || 'Approved',
        checkedDate: new Date().toLocaleDateString()
      });
      
      setIsProcessing(false);
      alert('Stage approved successfully! Next stage unlocked.');
      onClose && onClose();
    }
  };

  const handleReject = async () => {
    if (!feedback.trim()) {
      alert('Please provide feedback before rejecting');
      return;
    }

    if (window.confirm('Are you sure you want to REJECT this stage?')) {
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      updateStageStatus(tasks, setTasks, task.id, stageIndex, {
        status: STAGE_STATUS.UNLOCKED,
        checkingStatus: CHECKING_STATUS.REJECTED,
        checkerFeedback: feedback,
        checkedDate: new Date().toLocaleDateString()
      });
      
      setIsProcessing(false);
      alert('Stage rejected. Doer will be notified for revision.');
      onClose && onClose();
    }
  };

  const handleNeedsRevision = async () => {
    if (!feedback.trim()) {
      alert('Please provide specific revision notes');
      return;
    }

    if (window.confirm('Mark this stage as NEEDS REVISION?')) {
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      updateStageStatus(tasks, setTasks, task.id, stageIndex, {
        status: STAGE_STATUS.UNLOCKED,
        checkingStatus: CHECKING_STATUS.NEEDS_REVISION,
        checkerFeedback: feedback,
        checkedDate: new Date().toLocaleDateString()
      });
      
      setIsProcessing(false);
      alert('Stage marked for revision. Doer can resubmit.');
      onClose && onClose();
    }
  };

  if (!isCompleted) {
    return (
      <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6 text-center">
        <AlertTriangle size={48} className="text-yellow-600 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Not Ready for Checking</h3>
        <p className="text-yellow-700">
          Doer has not submitted this stage yet. Please wait for submission.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="bg-purple-600 text-white p-6 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">
              Stage {stage.stageNumber}: {stage.stageName}
            </h2>
            <p className="text-purple-100 text-sm">
              Task ID: {task.taskId} | Checker Workspace
            </p>
          </div>
          <StatusBadge status={stage.checkingStatus} />
        </div>
      </div>

      {/* Stage Information */}
      <div className="p-6 bg-gray-50 border-b">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Doer</p>
            <p className="font-semibold text-gray-800">{stage.doer}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Number of Outputs</p>
            <p className="font-semibold text-gray-800">{stage.numberOfOutput}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Deadline</p>
            <p className="font-semibold text-gray-800">{stage.deadline}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Submitted Date</p>
            <p className="font-semibold text-gray-800">{stage.lastUpdated}</p>
          </div>
        </div>
      </div>

      {/* Work Review Section */}
      <div className="p-6 space-y-6">
        {/* Instructions */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h3 className="font-semibold text-purple-800 mb-2">🔍 Checking Instructions</h3>
          <ul className="text-sm text-purple-700 space-y-1 list-disc list-inside">
            <li>Review the submitted output thoroughly</li>
            <li>Verify all {stage.numberOfOutput} outputs are completed</li>
            <li>Check quality and accuracy of work</li>
            <li>Provide constructive feedback</li>
            <li>Approve, reject, or request revisions</li>
          </ul>
        </div>

        {/* Submitted Links */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800 text-lg">Submitted Work</h3>
          
          {/* Output Link */}
          <div className="bg-white border border-gray-300 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="text-blue-600" size={24} />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Output Link</p>
                  <p className="text-xs text-gray-500">Main deliverable</p>
                </div>
              </div>
              {stage.outputLink ? (
                <a
                  href={stage.outputLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <ExternalLink size={16} />
                  Open Link
                </a>
              ) : (
                <span className="text-sm text-gray-400">No link provided</span>
              )}
            </div>
            {stage.outputLink && (
              <p className="text-xs text-gray-600 mt-2 break-all">{stage.outputLink}</p>
            )}
          </div>

          {/* Checklist Link */}
          {stage.checklistLink && (
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="text-green-600" size={24} />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Checklist Link</p>
                    <p className="text-xs text-gray-500">Verification document</p>
                  </div>
                </div>
                <a
                  href={stage.checklistLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  <ExternalLink size={16} />
                  Open Link
                </a>
              </div>
              <p className="text-xs text-gray-600 mt-2 break-all">{stage.checklistLink}</p>
            </div>
          )}
        </div>

        {/* Feedback Section */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Checker Feedback {stage.checkingStatus === CHECKING_STATUS.PENDING && '*'}
          </label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Provide detailed feedback about the work quality, completeness, and any issues found..."
            rows="5"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Your feedback will be shared with the doer
          </p>
        </div>

        {/* Previous Feedback */}
        {stage.checkerFeedback && (
          <div className="bg-gray-100 border border-gray-300 rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">Previous Feedback:</p>
            <p className="text-sm text-gray-600">{stage.checkerFeedback}</p>
            <p className="text-xs text-gray-500 mt-2">
              Checked on: {stage.checkedDate || 'N/A'}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        {isPending && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
            <Button
              onClick={handleApprove}
              variant="success"
              loading={isProcessing}
              icon={<CheckCircle size={18} />}
              fullWidth
            >
              Approve
            </Button>
            <Button
              onClick={handleNeedsRevision}
              variant="warning"
              loading={isProcessing}
              icon={<AlertTriangle size={18} />}
              fullWidth
            >
              Needs Revision
            </Button>
            <Button
              onClick={handleReject}
              variant="danger"
              loading={isProcessing}
              icon={<XCircle size={18} />}
              fullWidth
            >
              Reject
            </Button>
          </div>
        )}

        {/* Status Messages */}
        {stage.checkingStatus === CHECKING_STATUS.APPROVED && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-semibold flex items-center gap-2">
              <CheckCircle size={20} />
              ✅ Stage approved on {stage.checkedDate}
            </p>
          </div>
        )}

        {stage.checkingStatus === CHECKING_STATUS.REJECTED && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-semibold flex items-center gap-2">
              <XCircle size={20} />
              ❌ Stage rejected on {stage.checkedDate}
            </p>
          </div>
        )}

        {stage.checkingStatus === CHECKING_STATUS.NEEDS_REVISION && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 font-semibold flex items-center gap-2">
              <AlertTriangle size={20} />
              ⚠️ Revision requested on {stage.checkedDate}
            </p>
          </div>
        )}

        {/* Back Button */}
        {onClose && (
          <Button
            onClick={onClose}
            variant="ghost"
            fullWidth
          >
            Back to Dashboard
          </Button>
        )}
      </div>
    </div>
  );
};

export default StageCheckerView;