import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE;

function AvailableJobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    fetch(`${API}/jobs/${id}/`)
      .then(res => res.json())
      .then(data => setJob(data));
  }, [id]);

  if (!job) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="w-full aspect-video overflow-hidden rounded-xl">
  <img
    src={job.image}
    alt={job.name}
    className="w-full h-full object-cover"
  />
</div>

      <h1 className="text-2xl font-bold mt-4">{job.name}</h1>
      <p className="mt-2">{job.description}</p>
      <p><b>Duration:</b> {job.duration}</p>
      <p><b>Slots:</b> {job.slots}</p>
      <p><b>Status:</b> {job.status}</p>

      <button
        onClick={() => navigate("../coordinator/signup")}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Apply Now
      </button>
    </div>
  );
}

export default AvailableJobDetail;
