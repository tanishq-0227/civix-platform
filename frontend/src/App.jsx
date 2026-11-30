import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ExplorePetitions from './pages/ExplorePetitions';
import CreatePetition from './pages/CreatePetition';
import PetitionDetail from './pages/PetitionDetail';
import MyPetitions from './pages/MyPetitions';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public & Discovery */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/explore" element={<ExplorePetitions />} />
              <Route path="/petitions/:id" element={<PetitionDetail />} />

              {/* Authenticated Citizen Workflow */}
              <Route
                path="/create"
                element={
                  <ProtectedRoute>
                    <CreatePetition />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-petitions"
                element={
                  <ProtectedRoute>
                    <MyPetitions />
                  </ProtectedRoute>
                }
              />

              {/* Admin Management & Analytics Workflow */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}