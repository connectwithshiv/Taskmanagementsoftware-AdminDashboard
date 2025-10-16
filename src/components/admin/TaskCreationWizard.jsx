import React, { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import CategorySelector from './CategorySelector';
import StageConfigurator from './StageConfigurator';
import { useTaskContext } from '../../context/TaskContext';

const TaskCreationWizard = ({ isOpen, onClose }) => {
  const { addTask, users } = useTaskContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [taskData, setTaskData] = useState({
    category: '',
    subCategory: '',
    subSubCategory: '',
    numberOfStages: 1,
    stages: []
  });

  const handleCategoryChange = (field, value) => {
    setTaskData({ ...taskData, [field]: value });
  };

  const handleStagesConfigured = (stages) => {
    setTaskData({ ...taskData, stages });
  };

  const handleNext = () => {
    if (currentStep === 1 && taskData.category && taskData.subCategory && taskData.subSubCategory) {
      setCurrentStep(2);
    } else if (currentStep === 2 && taskData.numberOfStages > 0) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (taskData.stages.length === taskData.numberOfStages) {
      const isValid = taskData.stages.every(stage => 
        stage.stageName && stage.doer && stage.checker && stage.numberOfOutput > 0
      );

      if (isValid) {
        addTask(taskData);
        // Reset form
        setTaskData({
          category: '',
          subCategory: '',
          subSubCategory: '',
          numberOfStages: 1,
          stages: []
        });
        setCurrentStep(1);
        onClose();
      } else {
        alert('Please fill all required fields for all stages');
      }
    }
  };

  const canProceed = () => {
    if (currentStep === 1) {
      // Check if all three levels are selected
      return !!(taskData.category && taskData.subCategory && taskData.subSubCategory);
    }
    if (currentStep === 2) {
      return taskData.numberOfStages > 0 && taskData.numberOfStages <= 10;
    }
    if (currentStep === 3) {
      return taskData.stages.length === taskData.numberOfStages &&
             taskData.stages.every(stage => 
               stage.stageName && stage.doer && stage.checker && stage.numberOfOutput > 0
             );
    }
    return false;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Step 1: Select Task Category</h3>
            <CategorySelector
              selectedCategory={taskData.category}
              selectedSubCategory={taskData.subCategory}
              selectedSubSubCategory={taskData.subSubCategory}
              onCategoryChange={(value) => handleCategoryChange('category', value)}
              onSubCategoryChange={(value) => handleCategoryChange('subCategory', value)}
              onSubSubCategoryChange={(value) => handleCategoryChange('subSubCategory', value)}
            />
            
            {/* Debug Info - Remove after testing */}
            <div className="mt-4 p-3 bg-gray-100 rounded text-xs">
              <p><strong>Debug Info:</strong></p>
              <p>Category: {taskData.category || 'Not selected'}</p>
              <p>Sub-Category: {taskData.subCategory || 'Not selected'}</p>
              <p>Sub-SubCategory: {taskData.subSubCategory || 'Not selected'}</p>
              <p>Can Proceed: {canProceed() ? '✅ Yes' : '❌ No'}</p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Step 2: Define Number of Stages</h3>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Selected Category:</strong> {taskData.category} → {taskData.subCategory} → {taskData.subSubCategory}
              </p>
            </div>
            <Input
              type="number"
              value={taskData.numberOfStages}
              onChange={(e) => handleCategoryChange('numberOfStages', parseInt(e.target.value) || 1)}
              label="Number of Stages"
              placeholder="Enter number of stages (1-10)"
              required
            />
            <p className="text-sm text-gray-500">
              Each stage will have its own Doer and Checker. Stages will unlock sequentially after approval.
            </p>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-700">
                <strong>Category:</strong> {taskData.category} → {taskData.subCategory} → {taskData.subSubCategory}
                <br />
                <strong>Number of Stages:</strong> {taskData.numberOfStages}
              </p>
            </div>
            <StageConfigurator
              numberOfStages={taskData.numberOfStages}
              onStagesConfigured={handleStagesConfigured}
              users={users}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Multi-Stage Task" size="xlarge">
      <div className="space-y-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {step}
              </div>
              {step < 3 && (
                <div className={`flex-1 h-1 mx-2 ${
                  currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-4 border-t">
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            Back
          </Button>

          <div className="flex gap-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>

            {currentStep < 3 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleSubmit}
                disabled={!canProceed()}
              >
                Create Task
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TaskCreationWizard;