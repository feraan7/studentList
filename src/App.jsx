import React, { useState } from 'react'
import Student from './components/Student'

const App = () => {
  const [students, setStudents] = useState([
    { id: Date.now(), name: "Farhan", course: "BCA" },
    { id: Date.now() + 1, name: "Rahul", course: "BSc Computer Science" },
    { id: Date.now() + 2, name: "Akhil", course: "B.Tech" },
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
   
    if (!name.trim() && !course.trim()) {
      setFormError("Please enter a student name and course.");
      return;
    }

    if (!name.trim()) {
      setFormError("Please enter the student name.");
      return;
    }

    if (!course.trim()) {
      setFormError("Please enter the course.");
      return;
    }

     const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course.trim(),
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);

    setName("");
    setCourse("");
    setFormError("");
  };

  console.log( students);

  return (
    <div className="min-h-screen bg-[#FCF8FB] px-4 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#D3C2CD] bg-white p-8 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-[#1C1B1D]">Student List</h1>
        </div>

        <div className='mb-6'>
          <h3 className='inline-block rounded-full bg-[#FFEEE0] px-5 py-2 font-semibold text-[#530E53]'>
            Total Students: {students.length}
          </h3>
        </div>

        <form onSubmit={handleSubmit} className='mb-8'>
          <div className='flex flex-col gap-3 sm:flex-row'>
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setFormError("");
              }}
              className="min-w-0 flex-1 rounded-lg border border-[#D3C2CD] bg-[#F6F2F5] px-4 py-2 text-[#1C1B1D] placeholder:text-[#50434D] focus:border-[#530E53] focus:outline-none focus:ring-2 focus:ring-[#530E53]/20"
            />
            <input
              type="text"
              placeholder="Enter course"
              value={course}
              onChange={(e) => {
                setCourse(e.target.value);
                setFormError("");
              }}
              className="min-w-0 flex-1 rounded-lg border border-[#D3C2CD] bg-[#F6F2F5] px-4 py-2 text-[#1C1B1D] placeholder:text-[#50434D] focus:border-[#530E53] focus:outline-none focus:ring-2 focus:ring-[#530E53]/20"
            />
            <button
              type="submit"
              className='rounded-lg bg-[#530E53] px-4 py-2 font-semibold text-white hover:bg-[#6D286B] focus:outline-none focus:ring-2 focus:ring-[#530E53] focus:ring-offset-2'
            >
              + Add Student
            </button>
          </div>
          {formError && (
            <p className='mt-3 text-sm font-medium text-[#BA1A1A]' role="alert">
              {formError}
            </p>
          )}
        </form>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {students.map((student) => (
            <Student
              key={student.id}
              name={student.name}
              course={student.course}
            />
          ))}
        </div>
      </div>
    </div>

  )
}


export default App