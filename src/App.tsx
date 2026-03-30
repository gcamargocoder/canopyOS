import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Clientes from './pages/Clientes';
import AppointmentsPage from './pages/Appointments';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/clients" element={<Clientes />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="*" element={<Navigate to="/clients" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;