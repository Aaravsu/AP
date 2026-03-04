import React from 'react'

const TU = () => {
  return (
    /* Full Page Background: #221248 */
    <div className="min-h-screen bg-[#221248] p-8 font-sans">
      
      {/* Table Container: #05051B */}
      <div className="max-w-5xl mx-auto bg-[#05051B] rounded-3xl border border-[#42317F] shadow-2xl overflow-hidden">
        
        <div className="p-6">
          <h2 className="text-[#A99AD3] text-xl font-bold mb-6 px-2 uppercase tracking-widest">
            User Management
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#42317F] text-[#755CBB] text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">ID</th>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold text-center">Remove</th>
                </tr>
              </thead>

              <tbody className="text-white">
                {/* Row 1 */}
                <tr className="border-b border-[#42317F]/30 hover:bg-[#221248] transition-colors">
                  <td className="px-6 py-4 text-[#A99AD3] font-mono">01</td>
                  <td className="px-6 py-4 font-medium">abc</td>
                  <td className="px-6 py-4 text-gray-400">abc@gmail.com</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-red-400 hover:text-red-200 bg-red-900/20 hover:bg-red-900/40 px-4 py-1 rounded-full text-xs font-bold transition-all">
                      Remove
                    </button>
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="border-b border-[#42317F]/30 hover:bg-[#221248] transition-colors">
                  <td className="px-6 py-4 text-[#A99AD3] font-mono">02</td>
                  <td className="px-6 py-4 font-medium">def</td>
                  <td className="px-6 py-4 text-gray-400">def@gmail.com</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-red-400 hover:text-red-200 bg-red-900/20 hover:bg-red-900/40 px-4 py-1 rounded-full text-xs font-bold transition-all">
                      Remove
                    </button>
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="border-b border-[#42317F]/30 hover:bg-[#221248] transition-colors">
                  <td className="px-6 py-4 text-[#A99AD3] font-mono">03</td>
                  <td className="px-6 py-4 font-medium">ghi</td>
                  <td className="px-6 py-4 text-gray-400">ghi@gmail.com</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-red-400 hover:text-red-200 bg-red-900/20 hover:bg-red-900/40 px-4 py-1 rounded-full text-xs font-bold transition-all">
                      Remove
                    </button>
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

export default TU