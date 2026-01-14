import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE;

function AvailableJobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API}/jobs/`)
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {jobs.map(job => (
        <div
          key={job.id}
          onClick={() => navigate(`/jobs/${job.id}`)}
          className="border rounded-lg p-4 cursor-pointer hover:shadow-lg"
        >
          <img
  src={job.image}
  crossOrigin="anonymous"
  referrerPolicy="no-referrer"
  className="h-40 w-full object-cover rounded"
/>

          <h3 className="text-lg font-semibold mt-2">{job.name}</h3>
          <p>Duration: {job.duration}</p>
          <p>Slots: {job.slots}</p>
          <p>Status: {job.status}</p>
        </div>
      ))}
    </div>
  );
}

export default AvailableJobs;
