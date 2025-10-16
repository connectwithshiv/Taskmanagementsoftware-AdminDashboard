export const TASK_CATEGORIES = {
  Recruitment: {
    subCategories: {
      "Back office": {
        subSubCategories: ["Work From Home", "Work From Office", "Hybrid"]
      },
      "Field Jobs": {
        subSubCategories: ["Sales", "Marketing", "Support"]
      },
      "Technical": {
        subSubCategories: ["IT Support", "Development", "QA Testing"]
      }
    }
  },
  Operations: {
    subCategories: {
      "Data Entry": {
        subSubCategories: ["Manual Entry", "Automated Entry", "Verification"]
      },
      "Customer Service": {
        subSubCategories: ["Call Center", "Chat Support", "Email Support"]
      }
    }
  },
  Marketing: {
    subCategories: {
      "Digital Marketing": {
        subSubCategories: ["SEO", "Social Media", "Email Campaigns"]
      },
      "Traditional Marketing": {
        subSubCategories: ["Print", "TV/Radio", "Events"]
      }
    }
  }
};

export const getCategoryList = () => {
  return Object.keys(TASK_CATEGORIES);
};

export const getSubCategories = (category) => {
  return TASK_CATEGORIES[category] 
    ? Object.keys(TASK_CATEGORIES[category].subCategories) 
    : [];
};

export const getSubSubCategories = (category, subCategory) => {
  return TASK_CATEGORIES[category]?.subCategories[subCategory]?.subSubCategories || [];
};