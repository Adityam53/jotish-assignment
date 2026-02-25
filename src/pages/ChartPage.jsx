import { Bar } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { fetchData } from "../services/api";

export default function ChartPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchData();
      const raw = res?.TABLE_DATA?.data || [];

      const formatted = raw.slice(0, 10).map((item) => ({
        name: item[0],
        salary: item[5],
      }));

      setData(formatted);
    };

    loadData();
  }, []);

  const cleanSalary = (salary) => Number(salary.replace(/[$,]/g, ""));

  const chartData = {
    labels: data.map((d) => d.name),
    datasets: [
      {
        label: "Salary",
        data: data.map((d) => cleanSalary(d.salary)),
      },
    ],
  };

  return (
    <div className="page">
      <h2 style={{ marginBottom: "20px" }}>Salary Chart</h2>

      <div className="card">
        <Bar data={chartData} />
      </div>
    </div>
  );
}
