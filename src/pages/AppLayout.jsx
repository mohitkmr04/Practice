import { Link,Outlet } from "react-router-dom";

function AppLayout () {
    return(
        <div>
            <nav>
                <Link to="/">
                    Dashboard
                </Link>
                {"|"}
                <Link to="/about">
                    About
                </Link>
                {"|"}
                <Link to="/contact">
                    Contact USSS
                </Link>
                {"|"}
            </nav>

            <hr/>
            <Outlet/>
        </div>
    )
}

export default AppLayout;