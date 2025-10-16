import { useState } from 'react';
import { Save, Upload, Link2, FileText, Clock, Target, User } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import StatusBadge from '../common/StatusBadge';
import StageTimeline from '../stage/StageTimeline';

const StageWorkspace = ({ stage, taskId, onSave, onSubmit }) => {
  const [workData, setWorkData] = useState({
    outputLink: stage.outputLink || '',
    checklistLink: stage.checklistLink || '',
    notes: '',
    progress: 0
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setWorkData({ ...workData, [field]: value });
  };

  const handleSaveProgress = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    onSave && onSave(workData);
    setIsSaving(false);
  };

  const handleSubmitWork = async () => {
    if (!workData.outputLink) {
      alert('Please provide output link before submitting');
      return;
    }

    if (window.confirm('Submit this stage for checker verification?')) {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      onSubmit && onSubmit(workData);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Workspace */}
      <div className="lg:col-span-2 space-y-6">
        {/* Stage Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Stage {stage.stageNumber}: {stage.stageName}
            </h2>
            <StatusBadge status={stage.status} />
          </div>

          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Target className="text-orange-600" size={20} />
              <div>
                <p className="text-xs text-gray-500">Outputs</p>
                <p className="font-semibold text-gray-800">{stage.numberOfOutput}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-red-600" size={20} />
              <div>
                <p className="text-xs text-gray-500">Deadline</p>
                <p className="font-semibold text-gray-800">{stage.deadline}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="text-purple-600" size={20} />
              <div>
                <p className="text-xs text-gray-500">Checker</p>
                <p className="font-semibold text-gray-800">{stage.checker}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Work Submission Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Submit Your Work</h3>

          <div className="space-y-4">
            {/* Output Link */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Link2 size={16} className="text-blue-600" />
                Output Link *
              </label>
              <Input
                type="url"
                value={workData.outputLink}
                onChange={(e) => handleChange('outputLink', e.target.value)}
                placeholder="https://drive.google.com/your-output-file"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Paste the link to your completed work (Google Drive, Dropbox, etc.)
              </p>
            </div>

            {/* Checklist Link */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FileText size={16} className="text-green-600" />
                Checklist Link (Optional)
              </label>
              <Input
                type="url"
                value={workData.checklistLink}
                onChange={(e) => handleChange('checklistLink', e.target.value)}
                placeholder="https://docs.google.com/your-checklist"
              />
              <p className="text-xs text-gray-500 mt-1">
                Provide a verification checklist if applicable
              </p>
            </div>

            {/* Progress Percentage */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Work Progress: {workData.progress}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={workData.progress}
                onChange={(e) => handleChange('progress', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Not Started</span>
                <span>In Progress</span>
                <span>Completed</span>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Notes / Comments
              </label>
              <textarea
                value={workData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                placeholder="Add any notes about your work process, challenges, or important details..."
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSaveProgress}
                variant="outline"
                loading={isSaving}
                icon={<Save size={18} />}
                className="flex-1"
              >
                Save Progress
              </Button>
              <Button
                onClick={handleSubmitWork}
                variant="primary"
                loading={isSubmitting}
                disabled={!workData.outputLink || workData.progress < 100}
                icon={<Upload size={18} />}
                className="flex-1"
              >
                Submit for Checking
              </Button>
            </div>

            {workData.progress < 100 && (
              <p className="text-xs text-yellow-600 text-center">
                ⚠️ Set progress to 100% before submitting
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar - Timeline */}
      <div className="lg:col-span-1">
        <StageTimeline stage={stage} />
        
        {/* Quick Tips */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-2">💡 Quick Tips</h4>
          <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
            <li>Save your progress frequently</li>
            <li>Complete all {stage.numberOfOutput} outputs</li>
            <li>Double-check your work before submitting</li>
            <li>Provide clear links for easy verification</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StageWorkspace;