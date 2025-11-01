import Title from "../components/Title"
import { AppConfig } from "../config/AppConfig"
const Contact = () => {
  return (
    <section className="container">
      <title>
        { AppConfig.companyName + " | Contact us" }
      </title>
      <Title>Contact</Title>
    </section>
  )
}

export default Contact