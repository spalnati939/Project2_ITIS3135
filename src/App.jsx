import { Routes, Route, Outlet } from 'react-router'
import Header from './components/Header/Header'
import BlogPosts from './components/BlogPosts/BlogPosts'
import BlogPost from './components/BlogPost/BlogPost'
import Footer from './components/Footer/Footer'
import styles from './App.module.css'
import { AuthProvider } from './contet/AuthContext'
import Login from './components/Login/Login'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import Home from './components/Home/home'

function CardLayout() {
  return (
    <article className={styles.card}>
      <Outlet />
    </article>
  )
}

function App() {
  return (
    <AuthProvider>
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route element={<CardLayout />}>
              <Route path="/blog" element={<ProtectedRoute>
                <BlogPosts /> </ProtectedRoute>} />
              <Route path="/blog/:post_id" element={<BlogPost />} />
              <Route path="/login" element={<Login />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}

export default App
