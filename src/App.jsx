import React, { useContext, useState } from 'react'
import Student from './components/Student'
import { ThemeContext } from './components/Theme'
import { Sun, Moon } from 'lucide-react'


const App = () => {

  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [students, setStudents] = useState([
    { id: 1, name: "Farhan", course: "BCA" },
    { id: 2, name: "Rahul", course: "BSc Computer Science" },
    { id: 3, name: "Akhil", course: "B.Tech" },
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

 


  return (
    <div className={`min-h-screen px-4 py-12  ${
      darkMode ? 'bg-slate-950' : 'bg-[#FCF8FB]'
    }`}>
      // <div className={`max-w-3xl mx-auto rounded-2xl border p-8 shadow-lg ${
        darkMode
          ? 'bg-slate-900 border-slate-700'
          : 'bg-white border-[#D3C2CD]'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-3xl font-bold ${
            darkMode ? 'text-white' : 'text-[#1C1B1D]'
          }`}>
            Student List
          </h1>
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#530E53] text-white hover:bg-[#6D286B] focus:outline-none focus:ring-2 focus:ring-[#530E53] focus:ring-offset-2"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className='mb-6'>
          <h3 className={`inline-block rounded-full px-5 py-2 font-semibold ${
            darkMode
              ? 'bg-[#F0DDE9] text-[#530E53]'
              : 'bg-[#FFEEE0] text-[#530E53]'
          }`}>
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
              className={`min-w-0 flex-1 rounded-lg border px-4 py-2 focus:border-[#530E53] focus:outline-none focus:ring-2 focus:ring-[#530E53]/20 ${
                darkMode
                  ? 'border-slate-600 bg-slate-800 text-white placeholder:text-slate-400'
                  : 'border-[#D3C2CD] bg-[#F6F2F5] text-[#1C1B1D] placeholder:text-[#50434D]'
              }`}
            />
            <input
              type="text"
              placeholder="Enter course"
              value={course}
              onChange={(e) => {
                setCourse(e.target.value);
                setFormError("");
              }}
              className={`min-w-0 flex-1 rounded-lg border px-4 py-2 focus:border-[#530E53] focus:outline-none focus:ring-2 focus:ring-[#530E53]/20 ${
                darkMode
                  ? 'border-slate-600 bg-slate-800 text-white placeholder:text-slate-400'
                  : 'border-[#D3C2CD] bg-[#F6F2F5] text-[#1C1B1D] placeholder:text-[#50434D]'
              }`}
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
              darkMode={darkMode}
            />
          ))}
        </div>
      </div>
    </div>

  )
}


export default App