import { useEffect, useState } from "react";
import { fetchData } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function List() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchData();
      const raw = res?.TABLE_DATA?.data || [];

      const formatted = raw.map((item) => ({
        name: item[0],
        role: item[1],
        city: item[2],
        salary: item[5],
      }));

      setData(formatted);
    };

    loadData();
  }, []);

  return (
    <div className="page">
      <div className="header">
        <h2>Employee List</h2>
        <button
          className="btn btn-success"
          style={{ width: "150px" }}
          onClick={() => navigate("/chart")}
        >
          View Chart
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>City</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr
                key={index}
                onClick={() => navigate(`/details/${index}`, { state: item })}
              >
                <td>{item.name}</td>
                <td>{item.role}</td>
                <td>{item.city}</td>
                <td>{item.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
