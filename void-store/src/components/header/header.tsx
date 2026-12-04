
import { useShopStore } from '../../store/useShopStore';
import './header.css';

function Header() {

    const cart = useShopStore((state) => state.cart);

    const toggleCart = useShopStore(
        (state) => state.toggleCart
    );

    const count = cart.reduce(
        (sum,item) => sum + item.quantity,
        0
    );


    return (
        <header className="header">
            <a href="/" className="header__logo">VOID.</a>

            <nav className="header__nav">
                <a href="#shop">Shop</a><a href="#collections">Collections</a><a href="#about">About</a>
            </nav>

            <button className="header-bag"
            onClick={toggleCart}>
                BAG ({count})
            </button>
        </header>
    )
}

export default Header;