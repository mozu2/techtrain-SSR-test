import { Link } from "react-router-dom";

const Nav = () => {
    return(
        <nav>
            <Link to='/home'>ホーム</Link>
            <Link to='/detail'>詳細</Link>
            <Link to='/'>自己紹介</Link>
        </nav>
    )
}
export default Nav;