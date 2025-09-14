import React, { useState } from "react";
import { useForm } from "react-hook-form";
import InputField from "./components/InputField";
import AgeResult from "./components/AgeResult";

interface FormData {
  day: string;
  month: string;
  year: string;
}

const App: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [age, setAge] = useState<{ years: number | null; months: number | null; days: number | null }>({
    years: null,
    months: null,
    days: null,
  });

  const calculateAge = (data: FormData) => {
    const birthDate = new Date(`${data.year}-${data.month}-${data.day}`);
    const now = new Date();

    if (birthDate > now) {
      alert("Data no futuro não é válida");
      return;
    }

    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
      months -= 1;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setAge({ years, months, days });
  };

return (
  <div className="flex items-center justify-center min-h-screen w-full bg-gray-900 text-white">
    <div className="w-[400px] p-6 bg-gray-800 rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Calculadora de Idade</h1>
      <form onSubmit={handleSubmit(calculateAge)} className="space-y-4">
        <InputField
          label="Dia"
          name="day"
          register={register}
          errors={errors}
          type="number"
          placeholder="DD"
          min={1}
          max={31}
        />
        <InputField
          label="Mês"
          name="month"
          register={register}
          errors={errors}
          type="number"
          placeholder="MM"
          min={1}
          max={12}
        />
        <InputField
          label="Ano"
          name="year"
          register={register}
          errors={errors}
          type="number"
          placeholder="AAAA"
          min={1900}
          max={new Date().getFullYear()}
        />
        <button type="submit" className="mt-4 w-full p-2 bg-blue-600 rounded hover:bg-blue-700 transition">
          Calcular
        </button>
      </form>
      <AgeResult years={age.years} months={age.months} days={age.days} />
    </div>
  </div>
);
};

export default App;
