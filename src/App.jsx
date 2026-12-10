import Home from './pages/Home'
import Products from './pages/Products'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import RootLayout from './layout/RootLayout'
import NotFound from './components/NotFound'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='products' element={<Products />} />
        <Route path='about' element={<About />} />
        <Route path='jobs' element={<Jobs />} />
        <Route path='jobs/:id' element={<JobDetails />} />
        <Route path='*' element={<NotFound/>}/>
      </Route>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App
