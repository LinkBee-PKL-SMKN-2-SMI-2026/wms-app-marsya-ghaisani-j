import { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import EmployeeForm from "./components/EmployeeForm";

export interface Employee {
  id: number;
  name: string;
  role: string;
  isActive: boolean;
  department: string;
}

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Frontend Developer",
    isActive: true,
    department: "IT",
  },
  {
    id: 2,
    name: "Siti Aminah",
    role: "HR Specialist",
    isActive: true,
    department: "HR",
  },
  {
    id: 3,
    name: "Agus Pratama",
    role: "Financial Analyst",
    isActive: false,
    department: "Finance",
  },
  {
    id: 4,
    name: "Dina Lestari",
    role: "Marketing Specialist",
    isActive: true,
    department: "Marketing",
  },
  {
    id: 5,
    name: "Rizky Maulana",
    role: "Operations Staff",
    isActive: true,
    department: "Operations",
  },
];

export default function App() {
  const [employees, setEmployees] =
    useState<Employee[]>(initialEmployees);

  const handleAddEmployee = (newEmployee: Employee) => {
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Daftar Pegawai PKL
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            role={employee.role}
            isActive={employee.isActive}
            department={employee.department}
          />
        ))}
      </div>

      <EmployeeForm
        onAddEmployee={handleAddEmployee}
      />
    </div>
  );
}