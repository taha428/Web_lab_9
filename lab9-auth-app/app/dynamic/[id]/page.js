import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function DynamicPage({ params }) {
  const session = await getServerSession()
  if (!session) {
    redirect('/signin')
  }

  const { id } = params
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  const data = await res.json()

  return (
    <div>
      <h1>Dynamic Protected Page - ID: {id}</h1>
      <p>{data.title}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}
