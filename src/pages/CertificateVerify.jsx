import { useState } from "react";
import "./CertificateVerify.css";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function CertificateCheck() {
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/certificate/check/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reference_number: reference,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Invalid reference number");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="certificate-verify-page">
      <div className="certificate-verify-card">
        <div className="certificate-verify-head">
          <p className="certificate-verify-kicker">Trusted Validation</p>
          <h1>Certificate Verification</h1>
        </div>

        <form onSubmit={handleCheck} className="certificate-verify-form">
          <input
            type="text"
            placeholder="Enter Reference Number (e.g. NEX/INT/2025/65)"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="certificate-verify-input"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="certificate-verify-button"
          >
            {loading ? "Checking..." : "Verify Certificate"}
          </button>
        </form>

        {error && (
          <div className="certificate-verify-alert certificate-verify-alert-error">
            {error}
          </div>
        )}

        {result && (
          <div className="certificate-verify-alert certificate-verify-alert-success">
            <p className="certificate-verify-valid">Certificate is valid</p>

            <p>
              <strong>Reference:</strong> {result.reference_number}
            </p>
            <p>
              <strong>Student:</strong> {result.student_name}
            </p>
            <p>
              <strong>Course:</strong> {result.course}
            </p>
            <p>
              <strong>Issued On:</strong> {result.issued_on}
            </p>

            <a
              href={result.certificate_url}
              target="_blank"
              rel="noreferrer"
              className="certificate-verify-link"
            >
              View / Download Certificate
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
