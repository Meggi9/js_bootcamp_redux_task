import React from 'react';
import { useAppSelector } from './hooks/redux';
import AddUserButton from './components/AddUserButton';
import UserTable from './components/UserTable';
import UserDialog from './components/UserDialog';
import './App.css';

const App: React.FC = () => {
  const users = useAppSelector((s) => s.users.list);
  const selected = useAppSelector((s) => s.users.selectedUser);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">UserBase</span>
          </div>
          <p className="header-sub">Manage your team directory</p>
        </div>
      </header>

      <main className="app-main">
        <div className="section-header">
          <div>
            <h2 className="section-title">Users</h2>
            <span className="user-count">{users.length} member{users.length !== 1 ? 's' : ''}</span>
          </div>
          <AddUserButton />
        </div>

        <UserTable users={users} />
      </main>

      {selected && <UserDialog user={selected} />}
    </div>
  );
};

export default App;
