export default function Orders() {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-md">
      <h2 className="text-2xl font-bold">Orders</h2>
      <p className="text-white/60 mt-2">
        View all your placed orders here.
      </p>

      {/* <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-black/40 text-white/70">
            <tr>
              <th className="text-left px-4 py-3">Symbol</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Qty</th>
              <th className="text-left px-4 py-3">Price</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody className="text-white/80">
            <tr className="border-t border-white/10">
              <td className="px-4 py-3">TCS</td>
              <td className="px-4 py-3">BUY</td>
              <td className="px-4 py-3">10</td>
              <td className="px-4 py-3">₹3200</td>
              <td className="px-4 py-3 text-green-400 font-semibold">
                Executed
              </td>
            </tr>

            <tr className="border-t border-white/10">
              <td className="px-4 py-3">INFY</td>
              <td className="px-4 py-3">SELL</td>
              <td className="px-4 py-3">5</td>
              <td className="px-4 py-3">₹1500</td>
              <td className="px-4 py-3 text-yellow-400 font-semibold">
                Pending
              </td>
            </tr>
          </tbody>
        </table>
      </div> */}
    </div>
  );
}
