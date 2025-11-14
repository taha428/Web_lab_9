import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h1>Welcome to Lab 9 Auth App</h1>
      <p>This is the home page (public).</p>
      <ul>
        <li><Link href="/signin">Sign In</Link></li>
        <li><Link href="/main">Main (Protected)</Link></li>
        <li><Link href="/dynamic/1">Dynamic Page (Protected)</Link></li>
      </ul>
    </div>
  )
}
