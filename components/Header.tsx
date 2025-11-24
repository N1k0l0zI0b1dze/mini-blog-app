import Link from "next/link"


const Header = () => {
  return (
    <div>
      <header>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </header>
    </div>
  )
}

export default Header
