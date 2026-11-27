import { Link } from 'react-router'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Blog</h1>
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/blog">Blog posts</Link>
        <Link to="/login">Login</Link>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Header
