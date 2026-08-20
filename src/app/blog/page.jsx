import styles from "./page.module.css"
import Link from 'next/link'
import Image from 'next/image'

export const dynamic = 'force-dynamic'

async function getPosts() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/', {
      cache: 'no-store'
    })
    if (!res.ok) return []
    return await res.json()
  } catch (e) {
    console.log("Fetch failed", e)
    return []
  }
}

const Blog = async () => {
  let posts = await getPosts()

  if (posts.length === 0) {
    return <div className={styles.mainContainer}>No posts available right now</div>
  }

  return (
    <div className={styles.mainContainer}>
      {posts.map((post) => (
        <Link href={`/blog/${post.id}`} className={styles.container} key={post.id}>
          <div className={styles.imageContainer}>
            <Image
              src="https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt='blog image'
              width={400}
              height={250}
              className={styles.image}
            />  
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.desc}>{post.body}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Blog