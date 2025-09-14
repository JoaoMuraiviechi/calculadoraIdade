import React from "react";

interface AgeResultProps {
  years: number | null;
  months: number | null;
  days: number | null;
}

const AgeResult: React.FC<AgeResultProps> = ({ years, months, days }) => {
  return (
    <div className="mt-6 text-3xl text-center space-y-1">
      <p>{years !== null ? `${years} anos` : "--"}</p>
      <p>{months !== null ? `${months} meses` : "--"}</p>
      <p>{days !== null ? `${days} dias` : "--"}</p>
    </div>
  );
};

export default AgeResult;
