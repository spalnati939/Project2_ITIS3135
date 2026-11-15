import styles from './CommentForm.module.css'

function CommentForm() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <form onSubmit={handleSubmit}>
      <input className={styles.input} type="text" placeholder="Add a comment" />
      <button className={styles.button} type="submit">
        submit
      </button>
    </form>
  )
}

export default CommentForm
