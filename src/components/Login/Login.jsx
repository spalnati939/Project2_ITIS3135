import { useNavigate } from 'react-router'
import { useAuth } from '../../contet/useAuth'
import LoginForm from '../LoginForm/LoginForm'
import styles from './Login.module.css'
function Login() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const handleLogout = () => {
        logout()
        navigate('/')
    }
    return (
        <section>
            <h2 className={styles.heading}>Login</h2>
            {user ? (
                <>
                    <p className={styles.message}>You are logged in as {user.username}.</p>
                    <button className={styles.button} onClick={handleLogout}>
                        Logout
                    </button>
                </>
            ) : (
                <LoginForm />
            )}
        </section>
    )
}
export default Login