import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AddIssue from './pages/AddIssue';
import ServiceDashboard from './pages/ServiceDashboard';
import MyTasks from './pages/MyTasks';
import Management from './pages/Management';
import IssueDetails from './pages/IssueDetails';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-issue" element={<AddIssue />} />
            <Route path="/service-dashboard" element={<ServiceDashboard />} />
            <Route path="/my-tasks" element={<MyTasks />} />
            <Route path="/management" element={<Management />} />
            <Route path="/issue/:id" element={<IssueDetails />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;