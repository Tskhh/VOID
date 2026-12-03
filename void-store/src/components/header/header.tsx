import './header.css';

function Header() {
    return (
        <header className="header">
            <a href="/" className="header__logo">VOID.</a>

            <nav className="header__nav">
                <a href="#shop">Shop</a><a href="#collections">Collections</a><a href="#about">About</a>
            </nav>

            <button className="header__cart">
                Bag (0)
            </button>
        </header>
    )
}

export default Header;