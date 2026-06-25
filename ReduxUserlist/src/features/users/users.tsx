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
        <div>
            <table>
                <thead>
                    <tr>
                        <th>name</th>
                        <th>email</th>
                        <th>salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map(user => 
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.salary}</td>
                                <td>
                                    <button onClick={() => void dispatch(deleteUser(user.id))}>Delete</button>
                                    <Link to={`/update/${user.id.toString()}`}>Update</Link>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}