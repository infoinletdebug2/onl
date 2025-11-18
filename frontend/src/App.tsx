import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'sonner';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import VerifyEmail from './pages/VerifyEmail';
import PrivateRoute from './components/PrivateRoute';
import PublicRoute from './components/PublicRoute';
import RoleGuard from './components/RoleGuard';
import { AuthProvider } from './contexts/AuthContext';
import CoursesList from './pages/frontend/CoursesList';
import Home from './pages/frontend/Home';
import CourseDetail from './pages/frontend/CourseDetail';
import Categories from './pages/frontend/Categories';
import Instructors from './pages/frontend/Instructors';
import MyCourses from './pages/student/MyCourses';
import CoursePlayer from './pages/student/CoursePlayer';
import LessonView from './pages/student/LessonView';
import QuizView from './pages/student/QuizView';
import MyCertificates from './pages/student/MyCertificates';
import StudentProfile from './pages/student/StudentProfile';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCourses from './pages/admin/ManageCourses';
import CreateCourse from './pages/admin/CreateCourse';
import EditCourse from './pages/admin/EditCourse';
import ManageStudents from './pages/admin/ManageStudents';
import Analytics from './pages/admin/Analytics';

import { InlineEditorWrapper } from './.fluxez-editor/InlineEditorWrapper';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <InlineEditorWrapper>
      <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
            <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
            <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />
            <Route path="/verify-email" element={<PublicRoute><VerifyEmail /></PublicRoute>} />
            <Route path="*" element={
              <Layout>
                <Routes>
                  
                  <Route path="/courses" element={<CoursesList />} />
                  <Route path="/" element={<Home />} />
                  <Route path="/courses/:id" element={<CourseDetail />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/instructors" element={<Instructors />} />
                  <Route path="/student/courses" element={<PrivateRoute><MyCourses /></PrivateRoute>} />
                  <Route path="/student/courses/:courseId/learn" element={<PrivateRoute><CoursePlayer /></PrivateRoute>} />
                  <Route path="/student/courses/:courseId/lessons/:lessonId" element={<PrivateRoute><LessonView /></PrivateRoute>} />
                  <Route path="/student/courses/:courseId/quizzes/:quizId" element={<PrivateRoute><QuizView /></PrivateRoute>} />
                  <Route path="/student/certificates" element={<PrivateRoute><MyCertificates /></PrivateRoute>} />
                  <Route path="/student/profile" element={<PrivateRoute><StudentProfile /></PrivateRoute>} />
                  <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
                  <Route path="/admin/courses" element={<PrivateRoute><ManageCourses /></PrivateRoute>} />
                  <Route path="/admin/courses/create" element={<PrivateRoute><CreateCourse /></PrivateRoute>} />
                  <Route path="/admin/courses/:id/edit" element={<PrivateRoute><EditCourse /></PrivateRoute>} />
                  <Route path="/admin/students" element={<PrivateRoute><ManageStudents /></PrivateRoute>} />
                  <Route path="/admin/analytics" element={<PrivateRoute><Analytics /></PrivateRoute>} />
                  <Route path="*" element={<div className="p-6"><h1 className="text-2xl">404 - Page Not Found</h1></div>} />
                </Routes>
              </Layout>
            } />
          </Routes>
          <Toaster position="top-right" />
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </AuthProvider>
    </InlineEditorWrapper>);
}

export default App;