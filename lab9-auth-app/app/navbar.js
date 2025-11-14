import { getServerSession } from 'next-auth'
import Link from 'next/link'
import React from 'react'

async function Navbar() {
  const session = await getServerSession()

  return (
    <nav style={{padding:20, display:'flex', gap:20, alignItems:'center', borderBottom: '1px solid #eee'}}>
      <Link href="/">Home</Link>
      <Link href="/main">Main (Protected)</Link>
      <Link href="/dynamic/1">Dynamic (Protected)</Link>

      <div style={{marginLeft:'auto'}}>
        {!session ? (
          <Link href="/signin"><button>Sign In</button></Link>
        ) : (
          <>
            {session.user?.image && <img src={session.user.image} width={35} style={{borderRadius:'50%', verticalAlign:'middle', marginRight:8}} />}
            <span style={{marginRight:12}}>{session.user?.name}</span>
            <form action="/api/auth/signout" method="post" style={{display:'inline'}}>
              <button type="submit">Logout</button>
            </form>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
