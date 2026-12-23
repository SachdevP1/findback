import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>FindBack</h1>
      <p>Lost something on campus? Found something? FindBack helps connect you.</p>
      <button onClick={() => navigate('/report-lost')}>Report Lost Item</button>
      <button onClick={() => navigate('/report-found')}>Report Found Item</button>
      <button onClick={() => navigate('/browse')}>Browse Items</button>
    </div>
  )
}

export default Home