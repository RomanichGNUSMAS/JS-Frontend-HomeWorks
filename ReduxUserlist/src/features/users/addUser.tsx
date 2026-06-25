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
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={(e) => { setForm({ ...form, name: e.target.value }) }}
                    />
                </div>

                <div>
                    <label>Salary:</label>
                    <input
                        type="number"
                        value={form.salary}
                        onChange={(e) => { setForm({ ...form, salary: +e.target.value }) }}
                    />
                </div>

                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => { setForm({ ...form, email: e.target.value }) }}
                    />
                </div>

                <button type="submit">Creaete</button>
            </form>
        </div>
    )
}