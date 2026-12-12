import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AboutPage from './pages/About/AboutPage';
import BasisDimensionPage from './pages/BasisDimension/BasisDimensionPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import IndependencePage from './pages/Independence/IndependencePage';
import SubspacesPage from './pages/Subspaces/SubspacesPage';
import VectorOperationsPage from './pages/VectorOperations/VectorOperationsPage';
import VectorSpacesPage from './pages/VectorSpaces/VectorSpacesPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/vector-spaces" element={<VectorSpacesPage />} />
        <Route path="/vector-operations" element={<VectorOperationsPage />} />
        <Route path="/subspaces" element={<SubspacesPage />} />
        <Route path="/independence" element={<IndependencePage />} />
        <Route path="/basis-dimension" element={<BasisDimensionPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
