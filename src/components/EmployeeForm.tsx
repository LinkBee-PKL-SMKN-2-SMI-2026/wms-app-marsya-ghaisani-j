import {
  useForm,
  type SubmitHandler,
} from "react-hook-form";

import type { Employee } from "../App";

interface EmployeeFormInputs {
  name: string;
  role: string;
  department: string;
}

interface EmployeeFormProps {
  onAddEmployee: (newEmployee: Employee) => void;
}

export default function EmployeeForm({
  onAddEmployee,
}: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormInputs>();

  const onSubmit: SubmitHandler<EmployeeFormInputs> = (data) => {
    const newEmployee: Employee = {
      id: Date.now(),
      name: data.name,
      role: data.role,
      isActive: true,
      department: data.department,
    };

    onAddEmployee(newEmployee);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md p-6 mt-8 border rounded-lg shadow-md bg-white"
    >
      <h2 className="text-xl font-bold mb-4">
        Tambah Pegawai
      </h2>

      <div className="mb-4">
        <label className="block mb-1">
          Nama
        </label>

        <input
          {...register("name", {
            required: "Nama wajib diisi",
          })}
          className="w-full border p-2 rounded"
          placeholder="Nama pegawai"
        />

        {errors.name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label className="block mb-1">
          Role
        </label>

        <input
          {...register("role", {
            required: "Role wajib diisi",
          })}
          className="w-full border p-2 rounded"
          placeholder="Contoh: Frontend Developer"
        />

        {errors.role && (
          <p className="text-red-500 text-sm mt-1">
            {errors.role.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label className="block mb-1">
          Departemen
        </label>

        <select
          {...register("department", {
            required: "Departemen wajib dipilih",
          })}
          className="w-full border p-2 rounded"
        >
          <option value="">
            Pilih Departemen
          </option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Operations">Operations</option>
        </select>

        {errors.department && (
          <p className="text-red-500 text-sm mt-1">
            {errors.department.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-lg"
      >
        Simpan Data
      </button>
    </form>
  );
}