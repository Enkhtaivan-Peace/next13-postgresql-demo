'use client'
import React, { useRef } from 'react'
import { createPost } from './_actions'

function PostForm() {
  const formRef = useRef()
  async function action(formData) {
    const newData = {
        
    }
    console.log('formdata', formData)
    // await createPost(formData)
    // formRef.current.reset()
  }
  return (
      <form ref={formRef} onSubmit={action}>
          <h2 className='font-medium mb-2'>Create post form</h2>
          <input type='text' name='title' className='border border-slate-400' />
          <input type='text' name='content' className='border border-slate-400' />
      </form>
  )
}

export default PostForm