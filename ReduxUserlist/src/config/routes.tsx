import { createBrowserRouter } from "react-router-dom";
import { Home } from "../App";
import { UpdateUser } from "../features/users/updatePage";
import { Users } from "../features/users/users";
import { AddUser } from "../features/users/addUser";

export const routes = createBrowserRouter([
    {
        path: '', element: <Home />, children: [
            { path: 'update/:id', element: <UpdateUser /> },
            { path: 'users', element: <Users /> },
            { path: 'users/new', element : <AddUser />}
        ]
    }
])