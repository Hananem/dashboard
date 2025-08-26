import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Main from './pages/Main';
import EndedCampaigns from './pages/EndedCampaigns';
import AcceptedCampaigns from './pages/AcceptedCampaigns';
import CanceledCampaigns from './pages/CanceledCampaigns';
import Users from './pages/Users';
import PendingCampaigns from './pages/PendingCampaigns';

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 ml-0 md:ml-64">
        <Routes>
          <Route element={<Outlet />}>
            <Route index path="/" element={<Main />} />
            <Route index path="ended" element={<EndedCampaigns />} />
            <Route path="/accepted" element={<AcceptedCampaigns />} />
            <Route path="/canceled" element={<CanceledCampaigns />} />
            <Route path="/pending" element={<PendingCampaigns />} />
            <Route path="/users" element={<Users />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;