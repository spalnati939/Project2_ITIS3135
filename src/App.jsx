import { Routes, Route } from 'react-router'
import Header from './components/Header/Header'
import BlogPosts from './components/BlogPosts/BlogPosts'
import BlogPost from './components/BlogPost/BlogPost'
import Footer from './components/Footer/Footer'
import styles from './App.module.css'
import { AuthProvider } from './contet/AuthContext'
import Login from './components/Login/Login'


function App() {
  return (
    <AuthProvider>
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <article className={styles.card}>
            <Routes>
              <Route path="/" element={<BlogPosts />} />
              <Route path="/blog" element={<BlogPosts />} />
              <Route path="/blog/:post_id" element={<BlogPost />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </article>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}

export default App
