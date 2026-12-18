import React, { useEffect, useState } from "react";
import api from "../Service/api";
function Dashboard() {
    const [jobs, setJobs] = useState([]);
    const [cmpName, setCmpName] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [location, setLocation] = useState("");
    const [status, setStatus] = useState("Applied");
    const [salary, setSalary] = useState("");

    const [editId, setEditId] = useState(null);
    // 1. GET all job applications
    const getJobs = async () => {
        try {
            const response = await api.get("/jobDetail/getUser");

            console.log("Job details:", response.data);

            setJobs(response.data);

        } catch (error) {
            console.log("Error fetching jobs:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getJobs();
    }, []);

    // 2. ADD or UPDATE job application
    const handleSubmit = async (e) => {
        e.preventDefault();

    
        const jobData = {
            cmpName,
            jobTitle,
            location,
            status,
            salary: Number(salary)
        };
        try {

            if (editId) {

                await api.put(`/jobDetail/updating/${editId}`, jobData);

                alert("Job updated successfully!");

                setEditId(null);

            } else {

                await api.post("/jobDetail/addUser", jobData);

                alert("Job added successfully!");

            }

            setCmpName("");
            setJobTitle("");
            setLocation("");
            setStatus("Applied");
            setSalary("");

            getJobs();

        } catch (error) {
            console.log("Error:", error.response?.data || error.message);
            alert("Operation failed!");
        }
    };

    // 3. DELETE job application
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }

        try {

            await api.delete(`/jobDetail/delete/${id}`);

            alert("Job deleted successfully!");

            getJobs();

        } catch (error) {
            console.log("Delete error:", error.response?.data || error.message);
        }
    };

    // 4. EDIT job application
    const handleEdit = (job) => {

        setEditId(job.id);

        setCmpName(job.cmpName);
        setJobTitle(job.jobTitle);
        setLocation(job.location);
        setStatus(job.status);
        setSalary(job.salary);
    };

    // 5. LOGOUT
    const handleLogout = () => {

        localStorage.removeItem("token");

        window.location.href = "/login";
    };

    return (
        <div style={{ padding: "20px" }}>

            <h2>Job Tracking Dashboard</h2>

            <button onClick={handleLogout}>Logout</button>

            <hr />

            <h3>{editId ? "Update Job" : "Add New Job"}</h3>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Company Name"
                    value={cmpName}
                    onChange={(e) => setCmpName(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Job Title"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />
                <br /><br />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <br /><br />

                <input
                    type="number"
                    placeholder="Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    {editId ? "Update Job" : "Add Job"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId(null);
                            setCmpName("");
                            setJobTitle("");
                            setLocation("");
                            setStatus("Applied");
                            setSalary("");
                        }}
                    >
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            <h3>Your Job Applications</h3>

            {jobs.length === 0 ? (
                <p>No job applications found.</p>
            ) : (

                <table border="1" cellPadding="10">

                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Job Title</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {jobs.map((job) => (

                            <tr key={job.id}>

                                <td>{job.cmpName}</td>
                                <td>{job.jobTitle}</td>
                                <td>{job.location}</td>
                                <td>{job.status}</td>
                                <td>{job.salary}</td>

                                <td>

                                    <button onClick={() => handleEdit(job)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(job.id)}>
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    );
}
export default Dashboard;