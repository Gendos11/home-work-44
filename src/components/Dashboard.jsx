import UserSection from './UserSection'

function Dashboard() {
  return (
    <section className="dashboard">
      <div className="dashboard__header">
        <h2 className="dashboard__title">Team workspace</h2>
        <p className="dashboard__subtitle">
          The user data below is shared through context with no prop drilling.
        </p>
      </div>
      <UserSection />
    </section>
  )
}

export default Dashboard
