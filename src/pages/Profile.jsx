import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif mb-6">My Profile</h1>

      {/* USER INFO */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
      </div>

      {/* ADDRESS (STATIC FOR NOW) */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-xl font-serif mb-4">Shipping Address</h2>
        <p>No address added yet.</p>
        <button className="mt-3 px-4 py-2 bg-black text-white rounded">
          Add Address
        </button>
      </div>

      {/* ORDERS */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-serif mb-4">My Orders</h2>
        <p>No orders yet.</p>
      </div>
    </div>
  );
};

export default Profile;
