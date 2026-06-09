/**
 * ProfilePage.jsx — User profile (/profile)
 *
 * Folder: src/pages/
 * Static demo data from src/data/user.js
 */
import { Link } from "react-router-dom";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaShoppingBag } from "react-icons/fa";
import AccountLayout from "../components/account/AccountLayout";
import { userProfile } from "../data/user";

const ProfilePage = () => {
  const { firstName, lastName, email, phone, avatar, memberSince, bio, address, stats } =
    userProfile;

  return (
    <AccountLayout
      title="My Profile"
      subtitle="Manage your personal information and account preferences."
    >
      {/* Profile hero card */}
      <div className="account-card account-card--hero mb-lg">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-lg">
          <img
            src={avatar}
            alt={`${firstName} ${lastName}`}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-primary object-cover shrink-0"
          />
          <div className="text-center sm:text-left flex-1">
            <span className="account-badge account-badge--member mb-sm inline-block">
              Nexora Member
            </span>
            <h2 className="heading-lg">
              {firstName} {lastName}
            </h2>
            <p className="text-body text-textSecondary mt-xs">{email}</p>
            <p className="text-small mt-sm">Member since {memberSince}</p>
            <p className="text-body mt-md max-w-xl">{bio}</p>
          </div>
          <button type="button" className="btn-outline shrink-0">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md mb-lg">
        {[
          { label: "Total Orders", value: stats.totalOrders, Icon: FaShoppingBag },
          { label: "Delivered", value: stats.delivered, Icon: FaShoppingBag },
          { label: "Wishlist", value: stats.wishlist, Icon: FaShoppingBag },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="account-stat">
            <Icon className="text-primary mb-sm" size={20} />
            <p className="product-price">{value}</p>
            <p className="text-small mt-xs">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Personal info */}
        <section className="account-card">
          <h3 className="heading-md mb-md">Personal Information</h3>
          <div className="space-y-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div>
                <label className="text-small block mb-xs">First Name</label>
                <input readOnly value={firstName} className="input-field bg-background" />
              </div>
              <div>
                <label className="text-small block mb-xs">Last Name</label>
                <input readOnly value={lastName} className="input-field bg-background" />
              </div>
            </div>
            <div>
              <label className="text-small block mb-xs">Email</label>
              <div className="relative">
                <FaEnvelope className="input-icon" />
                <input readOnly value={email} className="input-field input-field--icon bg-background" />
              </div>
            </div>
            <div>
              <label className="text-small block mb-xs">Phone</label>
              <div className="relative">
                <FaPhone className="input-icon" />
                <input readOnly value={phone} className="input-field input-field--icon bg-background" />
              </div>
            </div>
          </div>
        </section>

        {/* Shipping address */}
        <section className="account-card">
          <h3 className="heading-md mb-md">Default Address</h3>
          <div className="flex gap-md items-start mb-md">
            <FaMapMarkerAlt className="text-primary mt-xs shrink-0" size={18} />
            <div>
              <p className="text-body font-medium">{address.street}</p>
              <p className="text-body text-textSecondary">
                {address.city}, {address.state} {address.zip}
              </p>
              <p className="text-small mt-xs">{address.country}</p>
            </div>
          </div>
          <button type="button" className="btn-outline">
            Change Address
          </button>
        </section>
      </div>

      <div className="account-card mt-lg flex flex-col sm:flex-row items-center justify-between gap-md">
        <div>
          <h3 className="product-title">View your past purchases</h3>
          <p className="text-small mt-xs">Track deliveries and reorder your favorites.</p>
        </div>
        <Link to="/orders" className="btn-primary w-full sm:w-auto text-center">
          Order History
        </Link>
      </div>
    </AccountLayout>
  );
};

export default ProfilePage;
