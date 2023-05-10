import React from 'react'
// ssg хуудас
export async function generateStaticParams() {
    const posts = ['post-one', 'post-two']
    return posts.map( post => {
        return {
            postId: post
        }
    })
}
// seo 
export async function generateMetadata({params}) {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1' + params.postId)
    const data = await res.json()
    return {
        title: data.title
    }
}
async function PostByIdPage({ params, searchParams }) {
    console.log(params, searchParams)

  return (
    <div>{ params.postId }</div>
  )
}

export default PostByIdPage