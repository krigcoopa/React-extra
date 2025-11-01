import Title from "../components/Title"
import { AppConfig } from "../config/AppConfig"
const About = () => {
  return (
    <section className="container">
      <title>
        {AppConfig.companyName + " | About us"}
      </title>
      <Title>About</Title>
    </section>
  )
}

export default About