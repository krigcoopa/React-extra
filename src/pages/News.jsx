import Title from "../components/Title"
import { AppConfig } from "../config/AppConfig"
const News = () => {
  return (
    <section className="container">
      <title>
        { AppConfig.companyName + " | News" }
      </title>
      <Title>News</Title>
    </section>
  )
}

export default News