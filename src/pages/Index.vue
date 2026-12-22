<template>
  <Layout>
    <transition name="fade" appear>
      <main>
        <section class="sheet-hero">
          <h1>Sharique<i ref="dot">.</i></h1>
          <p class="hero-cta">
            <a ref="magnet" class="magnet" href="https://drive.google.com/file/d/1RqT5WxpXJJY3qrGvEeyV0HqeZ6PtV6VR/view?usp=sharing"
              target="_blank" rel="noopener noreferrer" aria-label="Open to work: view my resume (opens in a new tab)">
              <span class="magnet-label">OPEN TO WORK</span>
            </a>
          </p>
        </section>

        <section class="row">
          <div class="label">01 / ABOUT</div>
          <div class="body">
            <p class="lede">
              I'm a software engineer who works on the reliability side: performance testing, CI/CD automation and
              cloud infrastructure on AWS, built with Locust, GitHub Actions and Terraform.
            </p>
          </div>
        </section>

        <section class="row">
          <div class="label">02 / WORK</div>
          <div class="body">
            <a v-for="p in projects" :key="p.id" class="prj" :href="p.url" target="_blank" rel="noopener noreferrer">
              <span class="meta">{{ p.id }}</span>
              <span>
                <span class="name">{{ p.name }}</span>
                <span v-if="p.stack" class="meta stack">{{ p.stack }}</span>
              </span>
              <span class="meta">{{ p.date }} &nearr;</span>
            </a>
          </div>
        </section>

        <section class="row">
          <div class="label">03 / EXPERIENCE</div>
          <div class="body">
            <article v-for="job in experience" :key="job.position + job.dates" class="exp">
              <h3>
                <a :href="job.url" target="_blank" rel="noopener noreferrer" @mousemove="nudgePreview"
                  @mouseleave="resetPreview">{{ job.company }}</a>
                <span class="preview" aria-hidden="true">
                  <img :src="job.preview" alt="" width="640" height="350" decoding="async">
                </span>
              </h3>
              <p class="meta">{{ job.position }} &middot; {{ job.dates }}</p>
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
          <div class="label">05 / CERTIFICATES</div>
          <div class="body">
            <table class="kv">
              <tr v-for="c in certificates" :key="c.name">
                <td colspan="2">
                  <a class="cert" :href="c.url" target="_blank" rel="noopener noreferrer">{{ c.name }} &nearr;</a>
                </td>
              </tr>
            </table>
          </div>
        </section>

        <section class="row">
          <div class="label">06 / CONTACT</div>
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
  mounted() {
    const el = this.$refs.magnet;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce) return;

    // The pull begins at the orange dot in the heading and strengthens the closer
    // the cursor gets to the button.
    const PULL = 0.3; // how far the button follows the cursor at full strength
    const LEAN = 0.7; // extra lean of the label, on top of the button's
    const MAX = 14; // px cap for the button's travel
    const MIN_REACH = 120; // px, so the field never collapses if the dot is very close
    let frame = null;
    let pointer = null;
    let offset = { x: 0, y: 0 }; // the button's current travel, so we can measure its resting position

    const reset = () => {
      offset = { x: 0, y: 0 };
      el.classList.remove('is-near');
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
      el.style.setProperty('--lx', '0px');
      el.style.setProperty('--ly', '0px');
    };

    const update = () => {
      frame = null;
      if (!pointer) return;
      const box = el.getBoundingClientRect();
      const cx = box.left + box.width / 2 - offset.x;
      const cy = box.top + box.height / 2 - offset.y;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;

      const dotEl = this.$refs.dot;
      let reach = MIN_REACH;
      if (dotEl) {
        const d = dotEl.getBoundingClientRect();
        reach = Math.max(MIN_REACH, Math.hypot(d.left + d.width / 2 - cx, d.top + d.height / 2 - cy));
      }

      const dist = Math.hypot(dx, dy);
      if (dist >= reach) { reset(); return; }

      // 0 at the dot, 1 on the button; squared so the pull builds up gradually.
      const closeness = 1 - dist / reach;
      const strength = closeness * closeness;
      const clamp = (v, m) => Math.max(-m, Math.min(m, v));
      const mx = clamp(dx * PULL, MAX) * strength;
      const my = clamp(dy * PULL, MAX) * strength;
      offset = { x: mx, y: my };
      el.classList.add('is-near');
      el.style.setProperty('--mx', `${mx}px`);
      el.style.setProperty('--my', `${my}px`);
      el.style.setProperty('--lx', `${mx * LEAN}px`);
      el.style.setProperty('--ly', `${my * LEAN}px`);
    };

    this.onPointerMove = (e) => {
      // Only react to a real mouse or pen; touch has no hover, so there is nothing to attract to.
      if (e.pointerType === 'touch') return;
      pointer = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };
    this.onPointerLeave = () => { pointer = null; reset(); };

    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', this.onPointerLeave);
  },
  methods: {
    // The hover card drifts a few pixels with the cursor while it is over the company name.
    nudgePreview(e) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const box = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - box.left) / box.width) * 2 - 1; // -1 (left edge) .. 1 (right edge)
      const ny = ((e.clientY - box.top) / box.height) * 2 - 1; // -1 (top) .. 1 (bottom)
      const card = e.currentTarget.parentElement;
      card.style.setProperty('--px', `${(nx * 10).toFixed(1)}px`);
      card.style.setProperty('--py', `${(ny * 5).toFixed(1)}px`);
    },
    resetPreview(e) {
      const card = e.currentTarget.parentElement;
      card.style.setProperty('--px', '0px');
      card.style.setProperty('--py', '0px');
    },
  },
  beforeDestroy() {
    window.removeEventListener('pointermove', this.onPointerMove);
    document.documentElement.removeEventListener('mouseleave', this.onPointerLeave);
  },
  data() {
    return {
      projects: [
        {
          id: 'PRJ-004', date: '2025-04', name: 'Observability',
          stack: 'Prometheus · Alertmanager · Grafana · Kubernetes · Amazon EKS · eksctl',
          url: 'https://shariques.notion.site/Observability-14a79f1ca8e480d0a341c25fa0a515e9',
        },
        {
          id: 'PRJ-003', date: '2025-03', name: 'Portfolio',
          stack: 'Gridsome · Vue · Tailwind CSS · Docker · nginx · GitHub Actions · AWS EC2',
          url: 'https://shariques.notion.site/Portfolio-1bd79f1ca8e480c0a723e2cc1aff9784',
        },
        {
          id: 'PRJ-002', date: '2024-10', name: "Stan's Robot Shop",
          stack: 'Kubernetes · Amazon EKS · Helm · IAM OIDC · EBS CSI · ALB Ingress',
          url: 'https://shariques.notion.site/Microservices-Application-11479f1ca8e48093b458db91397835d9',
        },
        {
          id: 'PRJ-001', date: '2024-08', name: 'Three-tier Web Application',
          stack: 'Terraform · Elastic Beanstalk · AWS Amplify · MongoDB Atlas · GitHub Actions · Route 53',
          url: 'https://shariques.notion.site/MERN-Deployment-a1b0904b3c954b64a381a666854e429a',
        },
      ],
      stack: [
        ['Performance', 'Locust, k6, JMeter'],
        ['Observability', 'Grafana, Prometheus, ELK Stack'],
        ['Cloud', 'AWS (EC2, ECS, EKS, VPC, IAM, ALB, ECR, Route 53, S3); GCP (Compute Engine, GKE); DigitalOcean'],
        ['IaC', 'Terraform, Docker Compose'],
        ['Containers', 'Docker, Kubernetes, Helm, eksctl'],
        ['Data stores', 'PostgreSQL, MySQL, MongoDB, Redis'],
        ['CI/CD', 'GitHub Actions, Jenkins'],
      ],
      certificates: [
        { name: 'Claude Code in Action', url: 'https://verify.skilljar.com/c/ii6n3mn57ez7' },
        {
          name: "CS50's Introduction to Programming with Python",
          url: 'https://drive.google.com/file/d/1e901_m-SpZvDYjMmDagVyZQxprkSyuHC/view?usp=sharing',
        },
      ],
      experience: [
        {
          company: 'Vantage Circle',
          url: 'https://www.vantagecircle.com/',
          preview: '/previews/vantagecircle.jpg',
          position: 'Associate Performance Test Engineer',
          dates: '2026/04 – Present',
          items: [
            'Automated weekly Lighthouse performance audits via GitHub Actions, using AI to detect regressions, prioritize findings, and route remediation insights, reducing manual analysis by 50%',
            'Developed an AI-powered performance dashboard consolidating load-testing output and system monitoring metrics into a single view, shortening the path from test execution to trend, bottleneck, and SLA adherence analysis',
            'Engineered and executed performance testing strategies for cloud-native applications and APIs, diagnosing scalability limits, resource constraints, and latency issues across critical services',
            'Drove root-cause analysis of performance regressions with development, DevOps, and platform teams, tuning system configuration to improve application reliability, scalability, and SLA adherence',
          ],
        },
        {
          company: 'PearlThoughts',
          url: 'https://pearlthoughts.com/',
          preview: '/previews/pearlthoughts.jpg',
          position: 'DevOps Engineer Intern',
          dates: '2024/06 – 2024/07',
          items: [
            'Deployed a Strapi and React application to AWS ECS Fargate using Terraform, codifying EC2, VPC, security groups, Application Load Balancer, and IAM roles as infrastructure as code',
            'Containerized the application with Docker and published images to Amazon ECR, reducing deployment time by 30%',
            'Automated build and release with GitHub Actions, delivering 60% faster deployments and a 20% increase in successful deployments',
          ],
        },
      ],
    };
  },
};
</script>
