import { Link } from 'react-router'
import { useAuth } from '../../contet/useAuth'

function ProtectedRoute({ children }) {
    const { user } = useAuth()
    return user ? (
        children
    ) : (
        <section>
            <h2>Please log in</h2>
            <p>
                You need to <Link to="/login">log in</Link> to view this page.
            </p>
        </section>
    )
}
export default ProtectedRoute