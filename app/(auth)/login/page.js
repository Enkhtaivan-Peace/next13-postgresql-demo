import React from 'react'
import axios from 'axios'

const wait = (ms) => new Promise( (resolve) => setTimeout(resolve, ms))
async function Login() {
  console.log('hello')
  await wait(5000)
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts/1')
  return (
    <div>
        { JSON.stringify(data) }
    </div>
  )
}

export default Login