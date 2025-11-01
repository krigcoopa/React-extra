import Title from "../components/Title"
import { AppConfig } from "../config/AppConfig"
const Home = () => {
  return (
    <section className="container">
      <title>
        { AppConfig.companyName + " | Home" }
      </title>
      <Title>Home</Title>
    </section>
  )
}

export default Home