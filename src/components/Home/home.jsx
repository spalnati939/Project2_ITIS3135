import { Link } from 'react-router'
import { useAuth } from '../../contet/useAuth'
import styles from './home.module.css'

function Home() {
    const { user } = useAuth()

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <h2 className={styles.heading}>
                    {user ? 'Welcome back, ' + user.username + '!' : 'Welcome to My Blog'}
                </h2>
                <p className={styles.tagline}>
                    A simple place to read posts, join the conversation, and share your thoughts.
                </p>
                <div className={styles.buttons}>
                    <Link to="/blog">Explore Blog</Link>
                    {!user && <Link to="/login">Login</Link>}
                </div>
            </section>
            <section className={styles.features}>
                <div className={styles.feature}>
                    <h3>Read</h3>
                    <p>Browse posts on topics</p>
                </div>
                <div className={styles.feature}>
                    <h3>Comment</h3>
                    <p>Login to join the discussion on posts</p>
                </div>
                <div className={styles.feature}>
                    <h3>Stay in</h3>
                    <p>Your login follows you around the site</p>
                </div>
            </section>
        </div>
    )
}

export default Home