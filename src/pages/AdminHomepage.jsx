import { Link } from "react-router-dom";

const AdminHomepage = () => {
  const orders = [
    {
      _id: 123123,
      user: {
        name: "Abishek",
      },
      totalPrice: 110,
      status: "Processing",
    },
    {
      _id: 456456,
      user: {
        name: "John Doe",
      },
      totalPrice: 250,
      status: "Delivered",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 shadow rounded-lg bg-white">
          <h2 className="text-xl font-semibold">Revenue</h2>
          <p className="text-2xl">$10000</p>
        </div>
        <div className="p-4 shadow rounded-lg bg-white">
          <h2 className="text-xl font-semibold">Total Orders</h2>
          <p className="text-2xl">2000</p>
          <Link to="/admin/orders" className="text-blue-500 hover:underline">
            Manage Orders
          </Link>
        </div>
        <div className="p-4 shadow rounded-lg bg-white">
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-2xl">320</p>
          <Link to="/admin/products" className="text-blue-500 hover:underline">
            View Products
          </Link>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded-lg">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Order ID</th>
                <th className="py-3 px-4 text-left">User</th>
                <th className="py-3 px-4 text-left">Total Price</th>
                <th className="py-3 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
                {orders.length > 0 ?  (
              orders.map((order) => (
                <tr key={order._id} className="border-b hover:bg-gray cursor-pointer">
                  <td className="p-4">{order._id}</td>
                  <td className="p-4">{order.user.name}</td>
                  <td className="p-4">${order.totalPrice}</td>
                  <td className="p-4">{order.status}</td>
                </tr>
              ))
            ) : (
                <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500"></td>
                </tr>
            )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminHomepage;
