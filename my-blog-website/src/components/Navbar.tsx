import Link from "next/link";

export default function Navbar() {
  return (
    <div className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">HR Platform</h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <input
          type="text"
          placeholder="Search..."
          className="p-2 rounded-md text-gray-900"
        />
      </div>
    </div>
  );
}


  