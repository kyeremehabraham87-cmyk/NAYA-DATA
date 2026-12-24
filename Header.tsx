import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
export default async function Header() {
  const user = await getCurrentUser();
  return <header className="topbar"><nav className="nav">
    <Link className="brand" href="/">NayaData<span style={{color:"#102a36"}}>.</span></Link>
    <div className="navlinks">
      <Link href="/#services">Services</Link>
      {user ? <><Link href="/dashboard">Dashboard</Link><Link className="btn" href="/api/auth/logout">Sign out</Link></> :
        <><Link href="/login">Sign in</Link><Link className="btn" href="/register">Create account</Link></>}
    </div>
  </nav></header>;
}