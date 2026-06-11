import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Books from './pages/Books'
import BookDetail from './pages/BookDetail'
import Videos from './pages/Videos'
import VideoDetail from './pages/VideoDetail'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import Teachings from './pages/Teachings'
import TeachingDetail from './pages/TeachingDetail'
import Gallery from './pages/Gallery'
import DynamicPage from './pages/DynamicPage'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="books" element={<Books />} />
        <Route path="books/:slug" element={<BookDetail />} />
        <Route path="videos" element={<Videos />} />
        <Route path="videos/:slug" element={<VideoDetail />} />
        <Route path="events" element={<Events />} />
        <Route path="events/:slug" element={<EventDetail />} />
        <Route path="teachings" element={<Teachings />} />
        <Route path="teachings/:slug" element={<TeachingDetail />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="p/:slug" element={<DynamicPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
