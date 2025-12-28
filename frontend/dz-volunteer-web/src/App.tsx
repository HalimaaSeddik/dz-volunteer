import { useState } from 'react';
import { SignupPage } from './pages/SignupPage';
import { SigninPage } from './pages/SigninPage';
import { MissionDetailsPage } from './pages/MissionDetailsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';

import { MissionsPage } from './pages/MissionsPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'signin' | 'signup' | 'mission-details' | 'dashboard' | 'profile' | 'forgot-password' | 'reset-password' | 'missions'>('missions');

  return (
    <>
      {currentPage === 'signup' && (
        <SignupPage onNavigateToSignin={() => setCurrentPage('signin')} />
      )}
      {currentPage === 'signin' && (
        <SigninPage
          onNavigateToSignup={() => setCurrentPage('signup')}
          onNavigateToForgotPassword={() => setCurrentPage('forgot-password')}
        />
      )}
      {currentPage === 'forgot-password' && (
        <ForgotPasswordPage />
      )}
      {currentPage === 'reset-password' && (
        <ResetPasswordPage onNavigateToSignin={() => setCurrentPage('signin')} />
      )}
      {currentPage === 'mission-details' && (
        <MissionDetailsPage onNavigateToSignin={() => setCurrentPage('signin')} />
      )}
      {currentPage === 'missions' && (
        <MissionsPage
          onNavigateToSignin={() => setCurrentPage('signin')}
          onNavigateToMissions={() => setCurrentPage('missions')}
          onNavigateToMissionDetails={(id) => {
            if (id === '1') {
              setCurrentPage('mission-details');
            }
          }}
        />
      )}
      {currentPage === 'dashboard' && (
        <DashboardPage
          onNavigateToProfile={() => setCurrentPage('profile')}
          onNavigateToMissions={() => setCurrentPage('missions')}
        />
      )}
      {currentPage === 'profile' && (
        <ProfilePage
          onNavigateToDashboard={() => setCurrentPage('dashboard')}
          onNavigateToMissions={() => setCurrentPage('missions')}
        />
      )}
    </>
  );
}

export default App;
