import { Outlet, NavLink, } from "react-router";
import Layout from "../components/layout";
import '../components/Header.css'

const Navigation = () => {
    return ( 
        <Layout>
            <nav className="header">
            <ul>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to='/'>Conctact</NavLink></li>
                <li><NavLink to='/'>About me</NavLink></li>
            </ul>
            </nav>
            <Outlet />
        </Layout>
     );
}
 
export default Navigation;