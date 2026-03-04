import React from 'react'

const TB = () => {
  return (
    /* Full Page Background: #221248 */
    <div className="min-h-screen bg-[#221248] p-8 font-sans">
      
      {/* Table Container: #05051B */}
      <div className="max-w-6xl mx-auto bg-[#05051B] rounded-3xl border border-[#42317F] shadow-2xl overflow-hidden">
        
        <div className="p-6">
          <h2 className="text-[#A99AD3] text-xl font-bold mb-6 px-2 uppercase tracking-widest">
            Books Inventory
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#42317F] text-[#755CBB] text-xs uppercase tracking-[0.15em]">
                  <th className="px-6 py-4 font-bold">ID</th>
                  <th className="px-6 py-4 font-bold">Book Name</th>
                  <th className="px-6 py-4 font-bold">Author Name</th>
                  <th className="px-6 py-4 font-bold">Category</th>
                  <th className="px-6 py-4 font-bold text-center">Total Copies</th>
                  <th className="px-6 py-4 font-bold text-center">Available</th>
                </tr>
              </thead>

              <tbody className="text-white">
                {/* Row 1 */}
                <tr className="border-b border-[#42317F]/30 hover:bg-[#221248] transition-colors group">
                  <td className="px-6 py-5 text-[#A99AD3] font-mono">B-101</td>
                  <td className="px-6 py-5 font-semibold group-hover:text-[#A99AD3]">The Great Gatsby</td>
                  <td className="px-6 py-5 text-gray-300">F. Scott Fitzgerald</td>
                  <td className="px-6 py-5">
                    <span className="bg-[#42317F] text-[#A99AD3] px-3 py-1 rounded-md text-[10px] uppercase font-bold">Fiction</span>
                  </td>
                  <td className="px-6 py-5 text-center font-mono">15</td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-green-400 font-bold">12</span>
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="border-b border-[#42317F]/30 hover:bg-[#221248] transition-colors group">
                  <td className="px-6 py-5 text-[#A99AD3] font-mono">B-102</td>
                  <td className="px-6 py-5 font-semibold group-hover:text-[#A99AD3]">Atomic Habits</td>
                  <td className="px-6 py-5 text-gray-300">James Clear</td>
                  <td className="px-6 py-5">
                    <span className="bg-[#42317F] text-[#A99AD3] px-3 py-1 rounded-md text-[10px] uppercase font-bold">Self-Help</span>
                  </td>
                  <td className="px-6 py-5 text-center font-mono">20</td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-green-400 font-bold">08</span>
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="border-b border-[#42317F]/30 hover:bg-[#221248] transition-colors group">
                  <td className="px-6 py-5 text-[#A99AD3] font-mono">B-103</td>
                  <td className="px-6 py-5 font-semibold group-hover:text-[#A99AD3]">A Brief History of Time</td>
                  <td className="px-6 py-5 text-gray-300">Stephen Hawking</td>
                  <td className="px-6 py-5">
                    <span className="bg-[#42317F] text-[#A99AD3] px-3 py-1 rounded-md text-[10px] uppercase font-bold">Science</span>
                  </td>
                  <td className="px-6 py-5 text-center font-mono">10</td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-red-400 font-bold">01</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TB