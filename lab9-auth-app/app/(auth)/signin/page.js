import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function Signin() {
  const session = await getServerSession()
  if (session) {
    // redirect to home if already signed in
    redirect('/')
  }

  return (
    <div>
      <h1>Sign In</h1>
      <div style={{display:'flex', gap:10}}>
        <form action="/api/auth/signin/google" method="post">
          <button type="submit">Sign in with Google</button>
        </form>
        <form action="/api/auth/signin/github" method="post">
          <button type="submit">Sign in with GitHub</button>
        </form>
        <form action="/api/auth/signin/facebook" method="post">
          <button type="submit">Sign in with Facebook</button>
        </form>
      </div>
    </div>
  )
}
