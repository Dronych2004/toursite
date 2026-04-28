import { Outlet } from 'react-router-dom'
import Header from '../components/ui/Header'
import Footer from '../components/ui/Footer'

const MainLayout = () => {
  return (
    <>
      <Header />
      <div className="max-w-7xl mx-auto px-4">
        <Outlet />
      </div>
      <Footer />
    </>
  )
}

export default MainLayout
