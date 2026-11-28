import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import axios from 'axios'
import { useAuth } from '../../contet/useAuth'
import formStyles from '../CommentForm/CommentForm.module.css'
import listStyles from '../CommentList/CommentList.module.css'


function Comments() {
  const params = useParams()
  const { user } = useAuth()
  const [comment, setComment] = useState({
    name: '',
    content: '',
  })
  const [commentList, setCommentList] = useState([])
  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${params.post_id}/comments`)
      .then((res) => setCommentList(res.data))
      .catch((err) => console.error(err))
  }, [])
  const postComment = (e) => {
    e.preventDefault()
    if (comment.name === '' || comment.content === '') {
      console.error('Name and comment cannot be empty')
      return
    }
    axios
      .post(`https://jsonplaceholder.typicode.com/posts/${params.post_id}/comments`, {
        name: comment.name,
        body: comment.content,
      })
      .then((res) => setCommentList([...commentList, res.data]))
  }
  return (
    <div>
      <h3 className={listStyles.title}>comment</h3>
      {user ? (
        <form onSubmit={postComment}>
          <input
            className={formStyles.nameInput}
            placeholder="Name"
            value={comment.name}
            onChange={(e) => setComment({ ...comment, name: e.target.value })}
          />
          <textarea
            className={formStyles.input}
            placeholder="Comment"
            value={comment.content}
            onChange={(e) => setComment({ ...comment, content: e.target.value })}
          />
          <button className={formStyles.button} type="submit">
            Submit
          </button>
        </form>
      ) : (
        <p>
          please <Link to="/login">login</Link> to comment</p>
      )}
      {commentList.length === 0 ? (
        <p>no coments yet. comment first</p>
      ) : (
        commentList.map((c) => (
          <div key={c.id} className={listStyles.comment}>
            <p className={listStyles.commenter}>{c.name}</p>
            <p>{c.body}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default Comments
