import { Link } from 'react-router-dom'
import data from '../assets/data.json'

const Jobs = () => {
  return (
    <div className="jobs">
      {data.jobs.map((job) => (
        <Link key={job.id} to={`/jobs/${job.id}`}>
          <p>{job.title}</p>
          <p>{job.location}</p>
        </Link>
      ))}
    </div>
  )
}

export default Jobs
