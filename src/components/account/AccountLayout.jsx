/**
 * AccountLayout.jsx — Shared shell for profile & order pages
 *
 * Folder: src/components/account/
 * Layout: PageHeader → title → sidebar nav + main content → Footer
 */
import PageHeader from "../common/PageHeader";
import Footer from "../common/Footer";
import AccountNav from "./AccountNav";

const AccountLayout = ({ title, subtitle, children }) => (
  <div className="bg-background min-h-screen">
    <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl pt-md lg:pt-lg">
      <PageHeader />
    </div>

    <div className="page-container py-xl pb-2xl">
      <div className="mb-lg">
        <h1 className="heading-md">{title}</h1>
        {subtitle && <p className="text-body text-textSecondary mt-sm">{subtitle}</p>}
      </div>

      <div className="account-layout">
        <aside className="account-layout__sidebar">
          <AccountNav />
        </aside>
        <main className="account-layout__main">{children}</main>
      </div>

      <Footer />
    </div>
  </div>
);

export default AccountLayout;
