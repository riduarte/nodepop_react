import Header from "./header";
import Footer from "./footer";
import { Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <Header />
      <main className="container my-4">
        {" "}
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
