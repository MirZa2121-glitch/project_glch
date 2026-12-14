import Link from "next/link";
import { LeftAside, RightAside } from "../components/aside";

const Header = function() {
    return (
        <>
            <header>
                <div className="site-header fixed top-0 right-0 left-0 z-20 mx-auto w-full px-4 lg:max-w-7xl">
                    <div className="site-header-inner py-7">
                        <div className="site-header-bar flex items-center">
                            <LeftAside />
                            <nav className="site-header-brand flex items-center mx-auto gap-20">
                                <Link href="/" className="site-logo flex h-15 w-15 items-center justify-center rounded-[10px] bg-black duration-150 hover:scale-[1.5] hover:bg-transparent hover:text-[30px]">
                                    <p className="text-[28px] text-green-500 font-semibold">G</p>
                                </Link>
                            </nav>
                            <RightAside />
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header;