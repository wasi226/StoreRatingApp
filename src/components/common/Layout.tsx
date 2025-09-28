import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Settings, Users, Store } from 'lucide-react';
import PasswordUpdateModal from './PasswordUpdateModal';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href?: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  
  const { user, logout } = useAuth();

  const getNavigationItems = (): NavItem[] => {
    if (!user) return [];

    switch (user.role) {
      case 'admin':
        return [
          {
            icon: Users,
            label: 'Dashboard',
            onClick: (e) => {
              e.preventDefault();
              window.location.href = '/';
            }
          },
          {
            icon: Users,
            label: 'User Management',
            onClick: (e) => {
              e.preventDefault();
              window.location.href = '/admin/users';
            }
          },
          {
            icon: Store,
            label: 'Stores',
            onClick: (e) => {
              e.preventDefault();
              window.location.href = '/admin/stores';
            }
          },
        ];
      case 'user':
        return [
          {
            icon: Store,
            label: 'Stores',
            onClick: (e) => {
              e.preventDefault();
              window.location.href = '/';
            }
          },
        ];
      case 'store_owner':
        return [
          {
            icon: Store,
            label: 'Dashboard',
            onClick: (e) => {
              e.preventDefault();
              window.location.href = '/';
            }
          },
        ];
      default:
        return [];
    }
  };

  const getRoleColor = () => {
    switch (user?.role) {
      case 'admin':
        return 'bg-red-500';
      case 'store_owner':
        return 'bg-blue-500';
      default:
        return 'bg-green-500';
    }
  };

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'admin':
        return 'System Administrator';
      case 'store_owner':
        return 'Store Owner';
      default:
        return 'User';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-900">
                  <Store className="inline-block w-6 h-6 mr-2" />
                  Store Rating System
                </h1>
              </div>
            </div>
            
            {user && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <div className="flex items-center">
                      <span className={`inline-block w-2 h-2 rounded-full ${getRoleColor()} mr-1`}></span>
                      <p className="text-xs text-gray-500">{getRoleLabel()}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsPasswordModalOpen(true)}
                    className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="text-sm">Settings</span>
                  </button>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
      
      <PasswordUpdateModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
      />

      {/* Navigation */}
      {user && (
        <nav className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8">
              {getNavigationItems().map((item) => (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="flex items-center space-x-2 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-gray-300 transition-colors bg-transparent cursor-pointer"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;