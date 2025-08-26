const ShipperAccountPage = () => {
  // fake shipper data
  const shipper = {
    name: "Nguyen Van A",
    email: "shipperA@example.com",
    phone: "0123 456 789",
    address: "123 Le Loi, Ho Chi Minh City",
    hubLocation: "Ho Chi Minh", // can be: "Ho Chi Minh", "Ha Noi", "Da Nang"
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6 text-[#000a4A]">My Account</h1>

      {/* Shipper Info */}
      <div className="space-y-4">
        <div>
          <p className="text-gray-500 text-sm">Full Name</p>
          <p className="text-lg font-medium">{shipper.name}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Email</p>
          <p className="text-lg">{shipper.email}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Phone</p>
          <p className="text-lg">{shipper.phone}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Address</p>
          <p className="text-lg">{shipper.address}</p>
        </div>
      </div>

      {/* Distribution Hub Location */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4 text-[#000a4A]">Distribution Hub</h2>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <p className="text-sm text-gray-500">Hub Location</p>
          <p className="text-lg font-medium">{shipper.hubLocation}</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex gap-3">
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
          Edit Profile
        </button>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default ShipperAccountPage;
