import React, { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import { CategoryProvider } from './context/CategoryContext';
import { StageProvider } from './context/StageContext';
import MasterDashboard from './components/admin/MasterDashboard';
import DoerDashboard from './components/doer/DoerDashboard';
import CheckerDashboard from './components/checker/CheckerDashboard';

function App() {
  const [currentView, setCurrentView] = useState('admin');
  const [selectedUser, setSelectedUser] = useState('Alice Smith');

  const renderView = () => {
    switch(currentView) {
      case 'admin':
        return <MasterDashboard />;
      case 'doer':
        return <DoerDashboard doerName={selectedUser} />;
      case 'checker':
        return <CheckerDashboard checkerName={selectedUser} />;
      default:
        return <MasterDashboard />;
    }
  };

  return (
    <CategoryProvider>
      <TaskProvider>
        <StageProvider>
          <div className="min-h-screen bg-gray-100">
            {/* Navigation Bar */}
            <nav className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold">Task Flow Management System</h1>
                    <p className="text-xs text-gray-300 mt-1">Multi-Stage Workflow Manager</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentView('admin')}
                      className={`px-4 py-2 rounded-md transition font-medium ${
                        currentView === 'admin' 
                          ? 'bg-blue-600 shadow-lg' 
                          : 'bg-gray-700 hover:bg-gray-600'
                      }`}
                    >
                      Admin Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setCurrentView('doer');
                        setSelectedUser('Alice Smith');
                      }}
                      className={`px-4 py-2 rounded-md transition font-medium ${
                        currentView === 'doer' 
                          ? 'bg-blue-600 shadow-lg' 
                          : 'bg-gray-700 hover:bg-gray-600'
                      }`}
                    >
                      Doer View
                    </button>
                    <button
                      onClick={() => {
                        setCurrentView('checker');
                        setSelectedUser('Bob Johnson');
                      }}
                      className={`px-4 py-2 rounded-md transition font-medium ${
                        currentView === 'checker' 
                          ? 'bg-blue-600 shadow-lg' 
                          : 'bg-gray-700 hover:bg-gray-600'
                      }`}
                    >
                      Checker View
                    </button>
                  </div>
                </div>
              </div>
            </nav>

            {/* Main Content */}
            <div className="container mx-auto">
              {renderView()}
            </div>
          </div>
        </StageProvider>
      </TaskProvider>
    </CategoryProvider>
  );
}

export default App;