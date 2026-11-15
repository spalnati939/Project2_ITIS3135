import styles from './CommentList.module.css'

function CommentList({ comments }) {
  return (
    <section>
      <h3 className={styles.title}>existing comments:</h3>
      <ul className={styles.list}>
        {comments.map((comment) => (
          <li key={comment}>{comment}</li>
        ))}
      </ul>
    </section>
  )
}

export default CommentList
