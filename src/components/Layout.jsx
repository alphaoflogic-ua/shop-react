import { Outlet } from "react-router";
import PromoBar from "./PromoBar";
import Header from "./Header";
import Newsletter from "./Newsletter";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <PromoBar />
      <div className="max-w-page mx-auto px-gutter">
        <Header />
      </div>
      <main>
        <Outlet />
      </main>
      <div className="relative z-10 max-w-page mx-auto px-gutter mb-[calc(var(--spacing-newsletter-overlap)*-1)]">
        <Newsletter />
      </div>
      <Footer />
    </>
  );
}

export default Layout;
