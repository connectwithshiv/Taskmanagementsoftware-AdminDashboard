import { createContext, useContext, useState } from 'react';
import { USER_ROLES } from '../utils/constants';

const UserContext = createContext();

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    name: 'Admin User',
    email: 'admin@taskflow.com',
    role: USER_ROLES.ADMIN,
    avatar: null
  });

  const [allUsers] = useState([
    // Admin Users
    { id: 1, name: 'Admin User', email: 'admin@taskflow.com', role: USER_ROLES.ADMIN },
    
    // Doers
    { id: 2, name: 'Alice Smith', email: 'alice@taskflow.com', role: USER_ROLES.DOER },
    { id: 3, name: 'Charlie Brown', email: 'charlie@taskflow.com', role: USER_ROLES.DOER },
    { id: 4, name: 'Eve Wilson', email: 'eve@taskflow.com', role: USER_ROLES.DOER },
    { id: 5, name: 'John Doe', email: 'john@taskflow.com', role: USER_ROLES.DOER },
    { id: 6, name: 'Jane Smith', email: 'jane@taskflow.com', role: USER_ROLES.DOER },
    
    // Checkers
    { id: 7, name: 'Bob Johnson', email: 'bob@taskflow.com', role: USER_ROLES.CHECKER },
    { id: 8, name: 'Diana Prince', email: 'diana@taskflow.com', role: USER_ROLES.CHECKER },
    { id: 9, name: 'Frank Castle', email: 'frank@taskflow.com', role: USER_ROLES.CHECKER },
    { id: 10, name: 'Grace Lee', email: 'grace@taskflow.com', role: USER_ROLES.CHECKER },
    { id: 11, name: 'Henry Kim', email: 'henry@taskflow.com', role: USER_ROLES.CHECKER }
  ]);

  const switchUser = (userId) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
    }
  };

  const switchRole = (role) => {
    const usersWithRole = allUsers.filter(u => u.role === role);
    if (usersWithRole.length > 0) {
      setCurrentUser(usersWithRole[0]);
    }
  };

  const getUsersByRole = (role) => {
    return allUsers.filter(user => user.role === role);
  };

  const isAdmin = () => currentUser.role === USER_ROLES.ADMIN;
  const isDoer = () => currentUser.role === USER_ROLES.DOER;
  const isChecker = () => currentUser.role === USER_ROLES.CHECKER;

  const hasPermission = (requiredRole) => {
    const rolePriority = {
      [USER_ROLES.ADMIN]: 3,
      [USER_ROLES.CHECKER]: 2,
      [USER_ROLES.DOER]: 1
    };
    return rolePriority[currentUser.role] >= rolePriority[requiredRole];
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,
        allUsers,
        switchUser,
        switchRole,
        getUsersByRole,
        isAdmin,
        isDoer,
        isChecker,
        hasPermission
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;