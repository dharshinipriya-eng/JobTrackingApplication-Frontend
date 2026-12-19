
import React, { useEffect, useState } from "react";
import api from "../Service/api";
import "./Dashboard.css";

function Dashboard() {

    const [jobs, setJobs] = useState([]);

    const [cmpName, setCmpName] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [location, setLocation] = useState("");
    const [status, setStatus] = useState("Applied");
    const [salary, setSalary] = useState("");

    const [editId, setEditId] = useState(null);

    // Fetch all jobs belonging to the logged-in user
    const getJobs = async () => {
        try {
            const response = await api.get("/jobDetail/getUser");

            console.log("Job details:", response.data);

            setJobs(response.data);

        } catch (error) {
            console.log(
                "Error fetching jobs:",
                error.response?.data || error.message
            );
        }
    };

    // Load jobs when dashboard opens
    useEffect(() => {
        getJobs();
    }, []);

    // Add or update a job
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

                await api.put(
                    `/jobDetail/updating/${editId}`,
                    jobData
                );

                alert("Job updated successfully!");

                setEditId(null);

            } else {

                await api.post(
                    "/jobDetail/addUser",
                    jobData
                );

                alert("Job added successfully!");
            }

            setCmpName("");
            setJobTitle("");
            setLocation("");
            setStatus("Applied");
            setSalary("");

            getJobs();

        } catch (error) {

            console.log(
                "Error:",
                error.response?.data || error.message
            );

            alert("Operation failed!");
        }
    };

    // Delete a job
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }

        try {

            await api.delete(`/jobDetail/delete/${id}`);

            alert("Job deleted successfully!");

            getJobs();

        } catch (error) {

            console.log(
                "Delete error:",
                error.response?.data || error.message
            );
        }
    };

    // Load job details into the form for editing
    const handleEdit = (job) => {

        setEditId(job.id);

        setCmpName(job.cmpName);
        setJobTitle(job.jobTitle);
        setLocation(job.location);
        setStatus(job.status);
        setSalary(job.salary);
    };

    // Cancel editing
    const handleCancelEdit = () => {

        setEditId(null);

        setCmpName("");
        setJobTitle("");
        setLocation("");
        setStatus("Applied");
        setSalary("");
    };

    // Logout
    const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
};

    return (

        <div className="dashboard">

            <div className="dashboard-header">

                <h2>Job Tracking Dashboard</h2>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

            <div className="job-form-container">

                <h3>{editId ? "Update Job" : "Add New Job"}</h3>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Company Name"
                        value={cmpName}
                        onChange={(e) => setCmpName(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Job Title"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <input
                        type="number"
                        placeholder="Salary"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        min="0"
                        required
                    />

                    <button type="submit">
                        {editId ? "Update Job" : "Add Job"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={handleCancelEdit}
                        >
                            Cancel
                        </button>
                    )}

                </form>

            </div>

            <div className="job-list-container">

                <h3>My Job Applications</h3>

                {jobs.length === 0 ? (

                    <p>No job applications found.</p>

                ) : (

                    <table>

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

                                        <button
                                            className="edit-button"
                                            onClick={() => handleEdit(job)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(job.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

        </div>
    );
}

export default Dashboard;
