<template>
  <Layout>
    <transition name="fade" appear>
      <main>
        <section class="sheet-hero">
          <h1>Sharique<i>.</i></h1>
          <p class="meta">OPEN TO WORK</p>
        </section>

        <section class="row">
          <div class="label">01 / ABOUT</div>
          <div class="body">
            <p class="lede">
              I automate deployments, run cloud infrastructure and work to keep systems reliable.
              Hands-on with AWS, Kubernetes, Terraform and CI/CD pipelines.
            </p>
          </div>
        </section>

        <section class="row">
          <div class="label">02 / WORK</div>
          <div class="body">
            <a v-for="p in projects" :key="p.id" class="prj" :href="p.url" target="_blank" rel="noopener noreferrer">
              <span class="meta">{{ p.id }}</span>
              <span class="name">{{ p.name }}</span>
              <span class="meta">{{ p.date }} &nearr;</span>
            </a>
          </div>
        </section>

        <section class="row">
          <div class="label">03 / EXPERIENCE</div>
          <div class="body">
            <article v-for="job in experience" :key="job.company" class="exp">
              <h3><a :href="job.url" target="_blank" rel="noopener noreferrer">{{ job.company }}</a></h3>
              <p class="meta">{{ job.position }}</p>
              <ul>
                <li v-for="item in job.items" :key="item">{{ item }}</li>
              </ul>
            </article>
          </div>
        </section>

        <section class="row">
          <div class="label">04 / STACK</div>
          <div class="body">
            <table class="kv">
              <tr v-for="[key, value] in stack" :key="key">
                <td>{{ key }}</td>
                <td>{{ value }}</td>
              </tr>
            </table>
          </div>
        </section>

        <section class="row">
          <div class="label">05 / CONTACT</div>
          <div class="body">
            <div class="links">
              <a href="mailto:rsharique24@gmail.com">Email</a>
              <a href="https://github.com/sharqX/" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/shariquerahman" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://x.com/zarar_sharique" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://discord.gg/PFGd5NsjbE" target="_blank" rel="noopener noreferrer">Discord</a>
            </div>
          </div>
        </section>
      </main>
    </transition>
  </Layout>
</template>

<script>
export default {
  metaInfo: {
    title: 'Home',
  },
  data() {
    return {
      projects: [
        { id: 'PRJ-004', date: '2025-04', name: 'Observability', url: 'https://shariques.notion.site/Observability-14a79f1ca8e480d0a341c25fa0a515e9' },
        { id: 'PRJ-003', date: '2025-03', name: 'Portfolio', url: 'https://shariques.notion.site/Portfolio-1bd79f1ca8e480c0a723e2cc1aff9784' },
        { id: 'PRJ-002', date: '2024-10', name: "Stan's Robot Shop", url: 'https://shariques.notion.site/Microservices-Application-11479f1ca8e48093b458db91397835d9' },
        { id: 'PRJ-001', date: '2024-08', name: 'Three-tier Web Application', url: 'https://shariques.notion.site/MERN-Deployment-a1b0904b3c954b64a381a666854e429a' },
      ],
      stack: [
        ['Cloud', 'Amazon Web Services'],
        ['IaC', 'Terraform'],
        ['Containers', 'Docker, Kubernetes'],
        ['CI/CD', 'GitHub Actions, Jenkins'],
        ['OS', 'Linux, Windows'],
        ['Languages', 'Python, C++'],
      ],
      experience: [
        {
          company: 'PearlThoughts',
          url: 'https://pearlthoughts.com/',
          position: 'DevOps Engineer Intern',
          items: [
            'Configured essential AWS components, including EC2, VPC, Security Groups, Application Load Balancer, and IAM Roles, to ensure secure and scalable deployment',
            'Deployed a web application using Strapi and React on AWS ECS Fargate utilizing Terraform, implementing Infrastructure as Code (IaC) for efficient resource management',
            'Utilized Docker to containerize the application and pushed the image to AWS ECR, reducing deployment time by 30%',
            'Developed a CI/CD pipeline with GitHub Actions, achieving a 60% faster deployment process and a 20% increase in successful deployments',
          ],
        },
        {
          company: 'Assam Police Radio Organisation (APRO)',
          url: 'https://police.assam.gov.in/portlet-innerpage/assam-police-radio-organisation-apro',
          position: 'Internship Trainee',
          items: [
            'Acquired expertise in radio communication systems, operating and troubleshooting a wide range of equipment, resulting in enhanced team communication and reduced downtime by 40%',
            'Designed and deployed an Inverted-V antenna with operating frequencies of 7 MHz, 14 MHz and 21 MHz',
          ],
        },
        {
          company: 'OLatus',
          url: 'https://olatus.com/',
          position: 'Intern',
          items: [
            'Developed computer vision software for an autonomous robot using OpenCV, enabling real-time perception and analysis',
            "Implemented object detection algorithms to identify and track objects, improving the robot's decision-making capabilities",
            'Optimized image processing techniques for noise reduction, edge detection, and feature extraction, enhancing visual recognition accuracy',
            'Acquired strong robotics expertise, integrating computer vision with autonomous navigation and control mechanisms',
          ],
        },
        {
          company: 'BSNL',
          url: 'https://www.bsnl.co.in/',
          position: 'Intern',
          items: [
            'Gained a strong foundation in telecom services, understanding communication operations, including network infrastructure, signal transmission, routing, and protocols',
            'Studied telecom network architectures, including cellular, fiber-optic, and satellite communication systems, enhancing knowledge of connectivity solutions',
            'Explored signal processing techniques, learning about modulation, error correction, and data transmission methods for efficient communication',
            'Developed an understanding of telecom protocols, such as TCP/IP, VoIP, and LTE, ensuring seamless and secure data exchange across networks',
          ],
        },
      ],
    };
  },
};
</script>
