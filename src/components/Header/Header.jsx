import { Link, useNavigate } from 'react-router'
import styles from './Header.module.css'
import { useAuth } from '../../contet/useAuth'

function Header() {

  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => {
    logout()
    navigate('/')
  }
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>My Blog</h1>
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/blog">Blog posts</Link>
        {user ? (
          <button className={styles.logoutButton} onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )

}

export default Header
