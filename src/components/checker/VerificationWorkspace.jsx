import React, { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Dropdown from '../common/Dropdown';
import { CHECKING_STATUS } from '../../utils/constants';

const VerificationWorkspace = ({ stage }) => {
  const { updateStage } = useTaskContext();
  const [isEditingChecklist, setIsEditingChecklist] = useState(false);
  const [checklistLink, setChecklistLink] = useState(stage.checklistLink || '');

  const handleApproval = (status) => {
    updateStage(stage.taskFullId, stage.stageIndex, { checkingStatus: status });
  };

  const handleSubmitChecklist = () => {
    if (checklistLink.trim()) {
      updateStage(stage.taskFullId, stage.stageIndex, { checklistLink });
      setIsEditingChecklist(false);
    } else {
      alert('Please enter a valid checklist link');
    }
  };

  if (!stage.outputLink) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <p className="text-gray-500">⏳ Waiting for doer to submit output...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Stage Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-blue-50 p-4 rounded-lg">
        <div>
          <p className="text-xs text-gray-600">Number of Outputs</p>
          <p className="text-lg font-semibold text-gray-800">{stage.numberOfOutput}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Submitted On</p>
          <p className="text-lg font-semibold text-gray-800">{stage.lastUpdated}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Deadline</p>
          <p className="text-lg font-semibold text-red-600">{stage.deadline}</p>
        </div>
      </div>

      {/* Doer's Output */}
      <div className="p-4 bg-green-50 rounded-lg">
        <p className="text-sm font-medium text-gray-700 mb-2">Doer's Output Link:</p>
        <a 
          href={stage.outputLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline break-all"
        >
          {stage.outputLink}
        </a>
      </div>

      {/* Verification Status */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Verification Status
        </label>
        <Dropdown
          value={stage.checkingStatus}
          onChange={handleApproval}
          options={Object.values(CHECKING_STATUS)}
          className="w-full md:w-64"
        />
      </div>

      {/* Checklist Link */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Checklist Link
        </label>
        {isEditingChecklist ? (
          <div className="flex gap-2">
            <Input
              type="url"
              value={checklistLink}
              onChange={(e) => setChecklistLink(e.target.value)}
              placeholder="https://example.com/checklist"
              className="flex-1"
            />
            <Button onClick={handleSubmitChecklist}>
              Submit
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => {
                setIsEditingChecklist(false);
                setChecklistLink(stage.checklistLink || '');
              }}
            >
              Cancel
            </Button>
          </div>
        ) : stage.checklistLink ? (
          <div className="flex items-center gap-2">
            <a 
              href={stage.checklistLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex-1"
            >
              {stage.checklistLink}
            </a>
            <Button 
              variant="secondary" 
              className="text-sm px-3 py-1"
              onClick={() => {
                setIsEditingChecklist(true);
                setChecklistLink(stage.checklistLink);
              }}
            >
              Edit
            </Button>
          </div>
        ) : (
          <Button 
            variant="secondary"
            onClick={() => setIsEditingChecklist(true)}
          >
            + Add Checklist Link
          </Button>
        )}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 pt-4 border-t">
        <Button 
          variant="success"
          onClick={() => handleApproval('Approved')}
          className="flex-1"
        >
          ✓ Approve
        </Button>
        <Button 
          variant="danger"
          onClick={() => handleApproval('Rejected')}
          className="flex-1"
        >
          ✗ Reject
        </Button>
        <Button 
          variant="warning"
          onClick={() => handleApproval('Needs Revision')}
          className="flex-1"
        >
          ↻ Request Revision
        </Button>
      </div>
    </div>
  );
};

export default VerificationWorkspace;