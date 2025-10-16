import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Dropdown from '../common/Dropdown';
import DateTimePicker from '../common/DateTimePicker';
import Button from '../common/Button';
import { getStageTemplateNames } from '../../data/stageTemplates';
import { STAGE_STATUS, CHECKING_STATUS } from '../../utils/constants';
import { calculateDeadline } from '../../utils/stageHelpers';

const StageConfigurator = ({ numberOfStages, onStagesConfigured, users }) => {
  const [stages, setStages] = useState([]);
  const stageTemplates = getStageTemplateNames();

  useEffect(() => {
    // Initialize stages when numberOfStages changes
    const initialStages = Array.from({ length: numberOfStages }, (_, index) => ({
      stageNumber: index + 1,
      stageName: '',
      doer: '',
      checker: '',
      numberOfOutput: 10,
      status: index === 0 ? STAGE_STATUS.UNLOCKED : STAGE_STATUS.LOCKED,
      checkingStatus: CHECKING_STATUS.PENDING,
      outputLink: '',
      checklistLink: '',
      assignDate: new Date().toISOString().split('T')[0],
      deadline: calculateDeadline(index + 2),
      lastUpdated: new Date().toLocaleDateString()
    }));
    setStages(initialStages);
  }, [numberOfStages]);

  const handleStageChange = (index, field, value) => {
    const updatedStages = [...stages];
    updatedStages[index][field] = value;
    setStages(updatedStages);
    onStagesConfigured(updatedStages);
  };

  const isFormValid = () => {
    return stages.every(stage => 
      stage.stageName && stage.doer && stage.checker && stage.numberOfOutput > 0
    );
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-800">Configure {numberOfStages} Stages</h3>
      
      {stages.map((stage, index) => (
        <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h4 className="font-medium text-gray-700 mb-3">
            Stage {stage.stageNumber} {index === 0 && <span className="text-green-600 text-sm">(Unlocked)</span>}
            {index > 0 && <span className="text-gray-500 text-sm">(Will unlock after previous stage approval)</span>}
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stage Name *
              </label>
              <Dropdown
                value={stage.stageName}
                onChange={(value) => handleStageChange(index, 'stageName', value)}
                options={stageTemplates}
                placeholder="Select Stage Type"
                className="w-full"
              />
            </div>

            <Input
              type="number"
              value={stage.numberOfOutput}
              onChange={(e) => handleStageChange(index, 'numberOfOutput', parseInt(e.target.value))}
              label="Number of Output"
              placeholder="10"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assign Doer *
              </label>
              <Dropdown
                value={stage.doer}
                onChange={(value) => handleStageChange(index, 'doer', value)}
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
                onChange={(value) => handleStageChange(index, 'checker', value)}
                options={users.checkers}
                placeholder="Select Checker"
                className="w-full"
              />
            </div>

            <DateTimePicker
              value={stage.assignDate}
              onChange={(e) => handleStageChange(index, 'assignDate', e.target.value)}
              label="Assign Date"
              type="date"
              required
            />

            <DateTimePicker
              value={stage.deadline}
              onChange={(e) => handleStageChange(index, 'deadline', e.target.value)}
              label="Deadline"
              type="date"
              required
              min={stage.assignDate}
            />
          </div>
        </div>
      ))}

      {!isFormValid() && (
        <div className="text-sm text-red-600">
          * Please fill all required fields for all stages
        </div>
      )}
    </div>
  );
};

export default StageConfigurator;