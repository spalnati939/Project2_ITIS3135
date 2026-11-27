import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../contet/useAuth'
import styles from './LoginForm.module.css'

function LoginForm() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [formInput, setFormInput] = useState({
        username: '',
        password: '',
    })
    const [error, setError] = useState('')
    const submitForm = (e) => {
        e.preventDefault()
        if (formInput.username === '' || formInput.password === '') {
            setError('Please enter both a username and a password.')
            return
        }
        if (formInput.password.length < 6) {
            setError('Password must be at least 6 characters.')
            return
        }
        if (login(formInput.username, formInput.password)) {
            navigate('/blog')
        } else {
            setError('Invalid username or password.')
        }
    }
    return (
        <form className={styles.form} onSubmit={submitForm}>
            <label className={styles.label}>
                Username
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Username"
                    value={formInput.username}
                    onChange={(e) => setFormInput({ ...formInput, username: e.target.value })}
                />
            </label>
            <label className={styles.label}>
                Password
                <input
                    className={styles.input}
                    type="password"
                    placeholder="Password"
                    value={formInput.password}
                    onChange={(e) => setFormInput({ ...formInput, password: e.target.value })}
                />
            </label>
            {error !== '' && <p className={styles.error}>{error}</p>}
            <button className={styles.button} type="submit">
                Login
            </button>
            <p className={styles.hint}>Demo login: user / abcdef</p>
        </form>
    )
}
export default LoginForm