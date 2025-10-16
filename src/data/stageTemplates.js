export const STAGE_TEMPLATES = {
  "Data Extraction": {
    defaultOutputCount: 10,
    estimatedDays: 2
  },
  "Bulk Message": {
    defaultOutputCount: 10,
    estimatedDays: 1
  },
  "First Call": {
    defaultOutputCount: 10,
    estimatedDays: 3
  },
  "Follow Up": {
    defaultOutputCount: 5,
    estimatedDays: 2
  },
  "Final Review": {
    defaultOutputCount: 1,
    estimatedDays: 1
  }
};

export const getStageTemplateNames = () => {
  return Object.keys(STAGE_TEMPLATES);
};