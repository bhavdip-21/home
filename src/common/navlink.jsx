import Link from "next/link";
export default function Navlink() {
  return (
    <>
      <Link href="/" className="link">
        Home
      </Link>
      <Link href="/features" className="link">
        Features
      </Link>
      <Link href="/pricing" className="link">
        Pricing
      </Link>
      <Link href="/integration" className="link">
        Integration
      </Link>
    </>
  );
}
