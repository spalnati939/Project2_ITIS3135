import { Routes, Route } from 'react-router'
import Header from './components/Header/Header'
import BlogPosts from './components/BlogPosts/BlogPosts'
import BlogPost from './components/BlogPost/BlogPost'
import Footer from './components/Footer/Footer'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <article className={styles.card}>
          <Routes>
            <Route path="/" element={<BlogPosts />} />
            <Route path="/blog" element={<BlogPosts />} />
            <Route path="/blog/:post_id" element={<BlogPost />} />
          </Routes>
        </article>
      </main>
      <Footer />
    </div>
  )
}

export default App
