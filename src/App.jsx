import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Catalogs from './pages/Catalogs'
import Contacts from './pages/Contacts'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogs" element={<Catalogs />} />
        <Route path="contacts" element={<Contacts />} />
      </Route>
    </Routes>
  )
}
