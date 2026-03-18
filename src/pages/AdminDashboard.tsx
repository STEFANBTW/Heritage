import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrder, Order } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const { orders, updateOrderStatus } = useOrder();
  const navigate = useNavigate();

  if (!user || user.role !== 'admin') {
    navigate('/login');
    return null;
  }

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-32 pb-24 px-6 md:px-12 font-sans text-slate-300">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <span className="text-[#d44211] text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block">Mission Control</span>
            <h1 className="text-4xl font-serif text-white italic">Admin Dashboard</h1>
          </div>
          <button 
            onClick={() => { logout(); navigate('/'); }}
            className="border border-white/10 px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
          >
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          <div className="bg-[#141615] p-6 border border-white/5">
            <span className="text-slate-500 text-xs uppercase tracking-wider">Total Orders</span>
            <p className="text-3xl text-white font-serif mt-2">{orders.length}</p>
          </div>
          <div className="bg-[#141615] p-6 border border-white/5">
            <span className="text-slate-500 text-xs uppercase tracking-wider">Pending Processing</span>
            <p className="text-3xl text-[#d44211] font-serif mt-2">
              {orders.filter(o => o.status === 'Processing').length}
            </p>
          </div>
          <div className="bg-[#141615] p-6 border border-white/5">
            <span className="text-slate-500 text-xs uppercase tracking-wider">Total Revenue</span>
            <p className="text-3xl text-white font-serif mt-2">
              ${orders.reduce((sum, order) => sum + order.total, 0).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="bg-[#141615] border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="text-lg font-serif text-white">Recent Orders</h3>
            <button className="text-[10px] uppercase tracking-widest text-[#d44211]">Export CSV</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                <tr>
                  <th className="p-6">Order ID</th>
                  <th className="p-6">Customer</th>
                  <th className="p-6">Date</th>
                  <th className="p-6">Total</th>
                  <th className="p-6">Status</th>
                  <th className="p-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 font-mono text-slate-400">{order.id}</td>
                    <td className="p-6 text-white font-medium">{order.userName}</td>
                    <td className="p-6 text-slate-400">{new Date(order.date).toLocaleDateString()}</td>
                    <td className="p-6 text-white">${order.total.toLocaleString()}</td>
                    <td className="p-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        order.status === 'Delivered' ? 'bg-green-900/30 text-green-400' :
                        order.status === 'Shipped' ? 'bg-blue-900/30 text-blue-400' :
                        order.status === 'Cancelled' ? 'bg-red-900/30 text-red-400' :
                        'bg-yellow-900/30 text-yellow-400'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-6">
                      <select 
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                        className="bg-[#0a0a0a] border border-white/10 text-white text-xs p-2 rounded outline-none focus:border-[#d44211]"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
