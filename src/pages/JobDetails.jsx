import { useParams, Link } from 'react-router-dom'
import data from '../assets/data.json'

const JobDetails = () => {
  const { id } = useParams()
  const job = data.jobs.find((j) => j.id === Number(id))

  if (!job) return <h2>Job not found</h2>

  return (
    <div className="job-details">
      <h2>{job.title}</h2>
      <p>Location: {job.location}</p>
      <p>Salary: ${job.salary}</p>
      <Link to="/jobs"><button>Back to jobs</button></Link>
    </div>
  )
}

export default JobDetails
