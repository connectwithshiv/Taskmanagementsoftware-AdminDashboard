import { useState } from 'react';
import { Upload, Link2, Save, Clock, Target, AlertCircle } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import StatusBadge from '../common/StatusBadge';
import { useTaskContext } from '../../context/TaskContext';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';

const StageDoerView = ({ task, stageIndex, onClose }) => {
  const { updateStage } = useTaskContext();
  const stage = task.stages[stageIndex];
  
  const [formData, setFormData] = useState({
    outputLink: stage.outputLink || '',
    checklistLink: stage.checklistLink || '',
    notes: ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLocked = stage.status === STAGE_STATUS.LOCKED;
  const isSubmitted = stage.status === STAGE_STATUS.COMPLETED;

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSaveDraft = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    updateStage(task.id, stageIndex, {
      outputLink: formData.outputLink,
      checklistLink: formData.checklistLink,
      status: STAGE_STATUS.IN_PROGRESS
    });
    
    setIsSaving(false);
    alert('Progress saved successfully!');
  };

  const handleSubmit = async () => {
    if (!formData.outputLink) {
      alert('Please provide output link before submitting');
      return;
    }

    if (window.confirm('Are you sure you want to submit this stage for checking?')) {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      updateStage(task.id, stageIndex, {
        outputLink: formData.outputLink,
        checklistLink: formData.checklistLink,
        status: STAGE_STATUS.COMPLETED,
        checkingStatus: CHECKING_STATUS.PENDING
      });
      
      setIsSubmitting(false);
      alert('Stage submitted for checking!');
      onClose && onClose();
    }
  };

  if (isLocked) {
    return (
      <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6 text-center">
        <AlertCircle size={48} className="text-yellow-600 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Stage Locked</h3>
        <p className="text-yellow-700">
          This stage will unlock after Stage {stageIndex} is approved by the checker
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">
              Stage {stage.stageNumber}: {stage.stageName}
            </h2>
            <p className="text-blue-100 text-sm">
              Task ID: {task.taskId} | Doer Workspace
            </p>
          </div>
          <StatusBadge status={stage.status} />
        </div>
      </div>

      {/* Task Info */}
      <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 border-b">
        <div className="flex items-center gap-3">
          <Target className="text-orange-600" size={20} />
          <div>
            <p className="text-xs text-gray-500">Number of Outputs</p>
            <p className="text-lg font-bold text-gray-800">{stage.numberOfOutput}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Clock className="text-red-600" size={20} />
          <div>
            <p className="text-xs text-gray-500">Deadline</p>
            <p className="text-lg font-bold text-gray-800">{stage.deadline}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <AlertCircle className="text-purple-600" size={20} />
          <div>
            <p className="text-xs text-gray-500">Checking Status</p>
            <StatusBadge status={stage.checkingStatus} />
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="p-6 space-y-6">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">📋 Instructions</h3>
          <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
            <li>Complete the required number of outputs ({stage.numberOfOutput})</li>
            <li>Upload your work output link (Google Drive, Dropbox, etc.)</li>
            <li>Optionally provide checklist link for verification</li>
            <li>Save your progress frequently</li>
            <li>Submit when ready for checker review</li>
          </ul>
        </div>

        {/* Output Link */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Link2 size={16} className="text-blue-600" />
            Output Link *
          </label>
          <Input
            type="url"
            value={formData.outputLink}
            onChange={(e) => handleInputChange('outputLink', e.target.value)}
            placeholder="https://drive.google.com/..."
            disabled={isSubmitted}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Paste the link to your completed work (Google Drive, Dropbox, etc.)
          </p>
        </div>

        {/* Checklist Link */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Upload size={16} className="text-green-600" />
            Checklist Link (Optional)
          </label>
          <Input
            type="url"
            value={formData.checklistLink}
            onChange={(e) => handleInputChange('checklistLink', e.target.value)}
            placeholder="https://docs.google.com/..."
            disabled={isSubmitted}
          />
          <p className="text-xs text-gray-500 mt-1">
            Provide a checklist or verification document if applicable
          </p>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Notes / Comments
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Add any notes or comments about this stage..."
            rows="4"
            disabled={isSubmitted}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
          />
        </div>

        {/* Submission Status */}
        {isSubmitted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-semibold">
              ✅ Stage submitted successfully! Waiting for checker approval.
            </p>
          </div>
        )}

        {/* Action Buttons */}
        {!isSubmitted && (
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSaveDraft}
              variant="outline"
              loading={isSaving}
              icon={<Save size={18} />}
              className="flex-1"
            >
              Save Draft
            </Button>
            <Button
              onClick={handleSubmit}
              variant="primary"
              loading={isSubmitting}
              disabled={!formData.outputLink}
              icon={<Upload size={18} />}
              className="flex-1"
            >
              Submit for Checking
            </Button>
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

export default StageDoerView;