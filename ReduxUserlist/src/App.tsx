import { Link, Outlet } from "react-router-dom"

export const Home = () => {
  return (
    <div>
      home
      <Link to="/users/new">Add User</Link>
      <Outlet />
    </div>
  )
}