import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '@/app/layout/AppLayout';
import ForgotPassword from '@/app/pages/auth/ForgotPassword';
import Login from '@/app/pages/auth/Login';
import Register from '@/app/pages/auth/Register';
import Assets from '@/app/pages/modules/Assets';
import Attendance from '@/app/pages/modules/Attendance';
import Dashboard from '@/app/pages/modules/Dashboard';
import GroupDetails from '@/app/pages/modules/GroupDetails';
import Groups from '@/app/pages/modules/Groups';
import Issues from '@/app/pages/modules/Issues';
import Permissions from '@/app/pages/modules/Permissions';
import QC from '@/app/pages/modules/QC';
import Tasks from '@/app/pages/modules/Tasks';
import ProtectedRoute from '@/app/routes/ProtectedRoute';

const App = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />

    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/groups/:groupId" element={<GroupDetails />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/qc" element={<QC />} />
        <Route path="/issues" element={<Issues />} />
        <Route path="/permissions" element={<Permissions />} />
      </Route>
    </Route>

    <Route path="/" element={<Navigate to="/dashboard" replace />} />
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default App;
