import type { State, User } from "../../types/types";
import { createAppSlice } from "../../app/createAppSlice";

const initialState: State = {
    users: []
};

export const userSlice = createAppSlice({
    name: "user",
    initialState,
    reducers: (create) => {
        return {
            getUsers: create.asyncThunk<User[]>(async () => {
                const result = await fetch('http://localhost:4002/users');
                return (await result.json()) as User[];
            }, {
                fulfilled: (state, action) => {
                    state.users = action.payload;
                }
            }),
            addUser: create.asyncThunk<User, Omit<User, 'id'>>(async (newUser: Omit<User, 'id'>) => {
                const result = await fetch('http://localhost:4002/users', { 
                    method: "POST",
                    body: JSON.stringify(newUser)
                });
                return (await result.json()) as User;
            }, {
                fulfilled: (state, action) => {
                    state.users.push(action.payload);
                }
            }),
            updateUser: create.asyncThunk<User, User>(async (user: User) => {
                const result = await fetch(`http://localhost:4002/users/${user.id.toString()}`, {
                    method: "PUT",
                    body: JSON.stringify(user)
                });
                return (await result.json()) as User; 
            }, {
                fulfilled: (state, action) => {
                    const index = state.users.findIndex(u => u.id === action.payload.id);
                    if (index !== -1) {
                        state.users[index] = action.payload;
                    }
                }
            }),
            deleteUser: create.asyncThunk<User, number>(async (id: number) => {
                const result = await fetch(`http://localhost:4002/users/${id.toString()}`, {
                    method: "DELETE"
                });
                return (await result.json()) as User;
            }, {
                fulfilled: (state, action) => {
                    state.users = state.users.filter(user => user.id !== action.payload.id);
                }
            })
        };
    }
});

export const { getUsers, addUser, updateUser, deleteUser } = userSlice.actions;