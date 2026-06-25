import { Link, Outlet } from "react-router-dom"

export const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation Bar */}
      <nav className="bg-slate-800 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              User Management System
            </h1>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-8 text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">Welcome to User Management</h2>
          <p className="text-xl text-slate-300 mb-8">
            Efficiently manage and organize all your users in one place
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              to="/users/new"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            >
              Create New User
            </Link>
            <Link 
              to="/users"
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg border border-slate-600"
            >
              Browse All Users
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="text-3xl mb-3">📋</div>
            <h3 className="text-lg font-bold text-white mb-2">View Users</h3>
            <p className="text-slate-400">Browse all users with complete details and manage them easily</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="text-3xl mb-3">➕</div>
            <h3 className="text-lg font-bold text-white mb-2">Add Users</h3>
            <p className="text-slate-400">Create new user profiles with name, email, and salary information</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="text-3xl mb-3">✏️</div>
            <h3 className="text-lg font-bold text-white mb-2">Update Users</h3>
            <p className="text-slate-400">Modify user information and keep your data up to date</p>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-8 pb-12">
        <Outlet />
      </div>
    </div>
  )
}