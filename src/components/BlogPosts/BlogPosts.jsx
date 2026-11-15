import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'
import styles from './BlogPosts.module.css'

function BlogPosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])
  return (
    <section>
      <h2 className={styles.heading}>Blog Posts</h2>
      {loading ? (
        <p>Loading</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className={styles.post}>
            <h3 className={styles.title}>{post.title}</h3>
            <p className={styles.preview}>{post.body}</p>
            <Link to={`/blog/${post.id}`}>read more</Link>
          </div>
        ))
      )}
    </section>
  )
}

export default BlogPosts
