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
    <div className="page-container py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jobs.map(job => (
          <div
            key={job.id}
            onClick={() => navigate(`/jobs/${job.id}`)}
            className="border rounded-lg p-4 cursor-pointer hover:shadow-lg"
          >
            <div className="w-full aspect-video overflow-hidden rounded-lg">
              <br /><br /><br />
              <img
                src={job.image}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                alt={job.name}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-lg font-semibold mt-2">{job.name}</h3>
            <p>Duration: {job.duration}</p>
            <p>Slots: {job.slots}</p>
            <p>Status: {job.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AvailableJobs;
