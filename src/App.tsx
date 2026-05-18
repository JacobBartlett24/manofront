import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

function AppInner() {
  const { currentUser } = useApp();
  return currentUser ? <Dashboard /> : <LoginPage />;
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
