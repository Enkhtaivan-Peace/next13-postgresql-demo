import PostForm from "a/components/examples/serverActions/PostForm"
import Link from "next/link"
export const dynamic = 'force-dynamic'
async function PostPage() {
  return (
    <div>
        <Link href={'/post/create'}>create post</Link>
        <h2>All Posts</h2>
    </div>
  )
}

export default PostPage