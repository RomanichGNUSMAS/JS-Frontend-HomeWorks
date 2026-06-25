import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { User } from "../../types/types";
import { useAppDispatch } from "../../app/hooks";
import { updateUser } from "./userSlice";

export const UpdateUser: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const nav = useNavigate();
    const dispatch = useAppDispatch();

    const [form, setForm] = useState<Omit<User, 'id'>>({
        name: "",
        salary: 0,
        email: ""
    });

    useEffect(() => {
        if (!id) return;

        void fetch(`http://localhost:4002/users/${id}`)
            .then(res => res.json())
            .then((res: { error?: string }) => {
                if (res.error) {
                    void nav('/');
                    return;
                }
                setForm(res as Omit<User, 'id'>);
            })
            .catch(() => void nav('/'));
    }, [id, nav]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!id) return;
        dispatch(updateUser({ ...form, id: +id }))
            .unwrap()
            .then(() => {
                void nav('/users')
            })
            .catch(err => console.error(err))
    };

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

                <button type="submit">Save</button>
            </form>
        </div>
    );
};