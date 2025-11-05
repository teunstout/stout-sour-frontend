import Link from "next/link";

export default function MainNavBar() {
    return (
        <nav className="w-full px-6 py-2">
            <div className="max-w-7xl flex flex-col md:flex-row justify-between m-auto ">
                <ul className="flex font-medium">
                    <li className="flex items-center hover:text-primary transition-opacity duration-300">
                        <Link href="/" className="py-2 px-4" aria-current="page">
                            Home
                        </Link>
                    </li>
                    <li className="flex items-center hover:text-primary transition-opacity duration-300">
                        <Link href="/create/sour" className="py-2 px-4" aria-current="page">
                            Create
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
