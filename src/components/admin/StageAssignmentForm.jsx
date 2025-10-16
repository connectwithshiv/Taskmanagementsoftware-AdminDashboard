import React from 'react';
import Dropdown from '../common/Dropdown';
import Input from '../common/Input';
import DateTimePicker from '../common/DateTimePicker';

const StageAssignmentForm = ({ 
  stage, 
  stageIndex, 
  onChange, 
  users 
}) => {
  const handleChange = (field, value) => {
    onChange(stageIndex, field, value);
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-gray-800">
          Stage {stage.stageNumber}: {stage.stageName || 'Unnamed Stage'}
        </h4>
        {stageIndex === 0 ? (
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Unlocked</span>
        ) : (
          <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Locked</span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          value={stage.stageName}
          onChange={(e) => handleChange('stageName', e.target.value)}
          label="Stage Name"
          placeholder="e.g., Data Extraction"
          required
        />

        <Input
          type="number"
          value={stage.numberOfOutput}
          onChange={(e) => handleChange('numberOfOutput', parseInt(e.target.value))}
          label="Number of Output"
          placeholder="10"
          required
          min="1"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Assign Doer *
          </label>
          <Dropdown
            value={stage.doer}
            onChange={(value) => handleChange('doer', value)}
            options={users.doers}
            placeholder="Select Doer"
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Assign Checker *
          </label>
          <Dropdown
            value={stage.checker}
            onChange={(value) => handleChange('checker', value)}
            options={users.checkers}
            placeholder="Select Checker"
            className="w-full"
          />
        </div>

        <DateTimePicker
          value={stage.assignDate}
          onChange={(e) => handleChange('assignDate', e.target.value)}
          label="Assign Date"
          type="date"
          required
        />

        <DateTimePicker
          value={stage.deadline}
          onChange={(e) => handleChange('deadline', e.target.value)}
          label="Deadline"
          type="date"
          required
          min={stage.assignDate}
        />
      </div>

      <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
        {stageIndex === 0 
          ? '✓ This stage will be available immediately after task creation'
          : '⏳ This stage will unlock after the previous stage is approved by the checker'
        }
      </div>
    </div>
  );
};

export default StageAssignmentForm;