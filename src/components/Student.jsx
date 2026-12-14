import React from 'react'

const Student = ({ name, course }) => {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-4 rounded-xl border border-[#D3C2CD] bg-[#F6F2F5] p-4">
      <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F0DDE9] text-sm font-bold text-[#530E53]'>
        {initials}
      </div>
      <div className='min-w-0'>
        <h2 className="truncate text-xl font-semibold text-[#1C1B1D]">{name}</h2>
        <p className="text-[#50434D]">
          Course: {course}
        </p>
      </div>
    </div>
  )
}

export default Student