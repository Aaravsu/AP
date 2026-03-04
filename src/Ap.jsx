import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import logo from './assets/Logo.png'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip,Legend } from 'recharts'

// Import your components
import TU from './TU'
import TB from './TB'

const DashboardHome = () => {
  const bookBreakdown = [
    { name: 'Available', value: 3100, color: '#A99AD3' },
    { name: 'Borrowed', value: 900, color: '#755CBB' },
  ];

  return (
    <main className='max-w-6xl mx-auto p-10 animate-fadeIn'>
      {/* Stat Boxes */}
      <div className='flex flex-wrap justify-center gap-10 mb-16'>
        <div className='bg-[#42317F] border-2 border-[#755CBB] w-64 h-40 flex flex-col items-center justify-center rounded-3xl shadow-2xl'>
          <p className='text-[#A99AD3] text-lg font-semibold uppercase'>Total Users</p> 
          <p className='text-white text-4xl font-bold mt-2'>1,250</p> 
        </div>
        <div className='bg-[#42317F] border-2 border-[#755CBB] w-64 h-40 flex flex-col items-center justify-center rounded-3xl shadow-2xl'>
          <p className='text-[#A99AD3] text-lg font-semibold uppercase'>Total Books</p> 
          <p className='text-white text-4xl font-bold mt-2'>4,000</p> 
        </div>
      </div>

      {/* Pie Chart Section */}
      <div className='bg-[#05051B] p-10 rounded-[40px] border border-[#42317F] shadow-inner max-w-3xl mx-auto'>
  <h2 className='text-center text-[#A99AD3] text-xl font-bold mb-6 tracking-widest uppercase'>
    Book Availability Status
  </h2>
  <div className='h-80 w-full'>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie 
          data={bookBreakdown} 
          cx="50%" 
          cy="45%" 
          innerRadius={80} 
          outerRadius={110} 
          paddingAngle={10} 
          dataKey="value" 
          stroke="none"
        >
          {bookBreakdown.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        
        {/* Tooltip updated for high visibility: white text on black background */}
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#000', 
            borderRadius: '15px', 
            border: '2px solid #755CBB', 
            color: '#FFF' 
          }} 
          itemStyle={{ color: '#FFF' }} // Ensures the text inside is white
        />

        {/* Legend added below the chart to describe colors */}
        <Legend 
          verticalAlign="bottom" 
          align="center"
          iconType="circle"
          formatter={(value) => (
            <span className="text-[#A99AD3] font-medium px-2">{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  </div>
</div>
    </main>
  );
};

const Ap = () => {
  return (
    <Router>
      <div className='min-h-screen bg-[#221248] font-sans text-white'>
        
        {/* Navigation Bar */}
        <nav className='bg-[#05051B] px-8 py-4 flex items-center justify-between shadow-lg sticky top-0 z-50'> 
          <div className='flex items-center space-x-6'>
            <Link to="/">
              <img src={logo} alt="bunnyBookLogo" className='h-12 w-auto object-contain cursor-pointer hover:opacity-80 transition-opacity' />
            </Link>
            <h1 className='text-2xl font-bold tracking-tight text-[#A99AD3]'>Dashboard</h1>
          </div>

          <div className='flex space-x-8'>
            <Link to="/" className='text-white hover:text-[#755CBB] font-medium transition-colors'>Home</Link>
            <Link to="/users" className='text-white hover:text-[#755CBB] font-medium transition-colors'>Total Users</Link>
            <Link to="/books" className='text-white hover:text-[#755CBB] font-medium transition-colors'>Total Books</Link>
          </div>
        </nav>

        {/* Content Area */}
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/users" element={<TU />} />
          <Route path="/books" element={<TB />} />
        </Routes>

      </div>
    </Router>
  )
}

export default Ap