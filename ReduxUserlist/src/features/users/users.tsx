import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { deleteUser, getUsers } from "./userSlice";
import { Link } from "react-router-dom";

export const Users = () => {
    const  { users } = useAppSelector(state => state.user)
    const dispatch = useAppDispatch();
    useEffect(() => {
        void dispatch(getUsers())
    },[dispatch])
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Users Directory</h1>
                    <p className="text-slate-400">Manage and view all system users</p>
                </div>
                
                <div className="bg-slate-800 rounded-lg shadow-2xl overflow-hidden border border-slate-700">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                                    <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">Salary</th>
                                    <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {
                                    users.map(user => 
                                        <tr key={user.id} className="hover:bg-slate-700 transition-colors duration-200 bg-slate-800">
                                            <td className="px-6 py-4 text-white font-medium">{user.name}</td>
                                            <td className="px-6 py-4 text-slate-300">{user.email}</td>
                                            <td className="px-6 py-4 text-slate-300 font-semibold">${user.salary.toLocaleString()}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-3">
                                                    <button 
                                                        onClick={() => void dispatch(deleteUser(user.id))}
                                                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
                                                    >
                                                        Delete
                                                    </button>
                                                    <Link 
                                                        to={`/update/${user.id.toString()}`}
                                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg inline-block"
                                                    >
                                                        Update
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}