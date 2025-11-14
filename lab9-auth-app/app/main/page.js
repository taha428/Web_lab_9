import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function MainPage() {
  const session = await getServerSession()
  if (!session) {
    redirect('/signin')
  }

  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
  const data = await res.json()

  return (
    <div>
      <h1>Protected Main Page</h1>
      <p>Fetched on server: {data.title}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}
