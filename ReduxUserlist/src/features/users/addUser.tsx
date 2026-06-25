import { useState } from "react"
import type { User } from "../../types/types"
import { addUser } from "./userSlice"
import { useAppDispatch } from "../../app/hooks"
import { useNavigate } from "react-router-dom"

export const AddUser: React.FC = () => {
    const [form, setForm] = useState<Omit<User, 'id'>>({
        name: "",
        salary: 0,
        email: ""
    })
    const dispatch = useAppDispatch()
    const nav = useNavigate();
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        dispatch(addUser(form))
            .unwrap()
            .then(() => {
                void nav('/users');
            })
            .catch((err) => {
                console.error(err);
            });
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 flex items-center justify-center">
            <div className="w-full max-w-md">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Add New User</h1>
                    <p className="text-slate-400">Create a new user in the system</p>
                </div>
                
                <form onSubmit={handleSubmit} className="bg-slate-800 rounded-lg shadow-2xl p-8 border border-slate-700 space-y-6">
                    <div>
                        <label className="block text-white font-semibold mb-2 text-sm">Name</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => { setForm({ ...form, name: e.target.value }) }}
                            placeholder="Enter full name"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-white font-semibold mb-2 text-sm">Salary</label>
                        <input
                            type="number"
                            value={form.salary}
                            onChange={(e) => { setForm({ ...form, salary: +e.target.value }) }}
                            placeholder="Enter salary amount"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-white font-semibold mb-2 text-sm">Email</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => { setForm({ ...form, email: e.target.value }) }}
                            placeholder="Enter email address"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg mt-8"
                    >
                        Create User
                    </button>
                </form>
            </div>
        </div>
    )
}