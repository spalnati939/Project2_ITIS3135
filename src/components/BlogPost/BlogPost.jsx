import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'
import Comments from '../Comments/Comments'
import styles from './BlogPost.module.css'

function BlogPost() {
  const params = useParams()

  const [loading, setLoading] = useState(true)
  const [postData, setPostData] = useState()
  const [authorData, setAuthorData] = useState()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postRes = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${params.post_id}`
        )
        setPostData(postRes.data)

        const authorRes = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${postRes.data.userId}`
        )
        setAuthorData(authorRes.data)
      } catch (e) {
        console.log(e)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <section>
      {loading ? (
        <p>loading</p>
      ) : (
        <>
          <h2 className={styles.title}>{postData.title}</h2>
          <p className={styles.content}>{postData.body}</p>
          <p className={styles.meta}>
            <strong>author:</strong> {authorData.name}
          </p>
          <p className={styles.meta}>
            <strong>email:</strong> {authorData.email}
          </p>
          <Comments />
        </>
      )}
    </section>
  )
}

export default BlogPost
