import { ReactNode } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: ReactNode;
}

// Public routes that should NOT show the sidebar
const publicRoutes = ["/courses","/","/courses/:id","/categories","/instructors","/login","/signup","/forgot-password","/reset-password","/verify-email"];

// Check if a route is public (including dynamic routes)
function isPublicRoute(pathname: string): boolean {
  // Exact match
  if (publicRoutes.includes(pathname)) {
    return true;
  }

  // Check for dynamic routes
  if (pathname.match(/^\/courses\/[^\/]+$/)) { return true; }

  return false;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const showSidebar = !isPublicRoute(location.pathname);

  // Public layout with header
  if (!showSidebar) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="text-2xl font-bold text-gray-900">
                onl
              </Link>

              <nav className="hidden md:flex items-center space-x-8">
                <Link to="/courses" className="text-gray-700 hover:text-gray-900 font-medium">
                  Courses
                </Link>
                <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium">
                  Home
                </Link>
                <Link to="/categories" className="text-gray-700 hover:text-gray-900 font-medium">
                  Categories
                </Link>
                <Link to="/instructors" className="text-gray-700 hover:text-gray-900 font-medium">
                  Instructors
                </Link>
              </nav>

              <div className="flex items-center gap-3">
                {isAuthenticated ? (
                  <>
                    <Link to="/student/courses">
                      <Button>Dashboard</Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/login">
                      <Button variant="ghost">Sign In</Button>
                    </Link>
                    <Link to="/signup">
                      <Button>Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-white border-t border-gray-200 mt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-center text-gray-600 text-sm">
              © {new Date().getFullYear()} onl. Built with Fluxez
            </p>
          </div>
        </footer>
      </div>
    );
  }

  // Authenticated layout with sidebar
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}