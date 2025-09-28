import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/common/Layout';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import AdminDashboard from './components/admin/AdminDashboard';
import UserManagement from './components/admin/UserManagement';
import StoreList from './components/user/StoreList';
import StoreDashboard from './components/store/StoreDashboard';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [showRegister, setShowRegister] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return showRegister ? (
      <RegisterForm onSwitchToLogin={() => setShowRegister(false)} />
    ) : (
      <LoginForm onSwitchToRegister={() => setShowRegister(true)} />
    );
  }

  const renderDashboard = () => {
    // Basic path checking for admin routes
    const currentPath = window.location.pathname;
    
    switch (user.role) {
      case 'admin':
        if (currentPath === '/admin/users') {
          return <UserManagement />;
        } else if (currentPath === '/admin/stores') {
          // For now, we'll just show the admin dashboard for stores as well
          // A dedicated StoreManagement component could be added later
          return <AdminDashboard />;
        }
        return <AdminDashboard />;
      case 'store_owner':
        return <StoreDashboard />;
      case 'user':
        return <StoreList />;
      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">Unknown user role</p>
          </div>
        );
    }
  };

  return (
    <Layout>
      {renderDashboard()}
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;