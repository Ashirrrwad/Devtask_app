import { Routes, Route } from 'react-router-dom'
import Landing         from './screens/Landing'
import Login           from './screens/Login'
import Register        from './screens/Register'
import AccountSettings from './screens/AccountSettings'
import Profile         from './screens/Profile'

export default function App() {
  return (
    <div className="phone-frame">
      <div className="phone-screen">
        <Routes>
          <Route path="/"         element={<Landing />}         />
          <Route path="/login"    element={<Login />}           />
          <Route path="/register" element={<Register />}        />
          <Route path="/account"  element={<AccountSettings />} />
          <Route path="/profile"  element={<Profile />}         />
        </Routes>
      </div>
    </div>
  )
}
