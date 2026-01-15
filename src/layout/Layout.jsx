import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      
      {/* Navbar */}
      <nav className="border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">JobBoard</h1>

          <div className="flex gap-4">
            <a href="/signin" className="hover:text-blue-400">Sign in</a>
            <a href="/landingpage" className="hover:text-blue-400">Landing</a>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;
