<template>
  <Layout>
    <transition name="fade" appear>
      <main>
        <section class="sheet-hero">
          <h1>404<i>.</i></h1>
          <p class="meta">NO SUCH PAGE &mdash; <g-link to="/" style="text-decoration:underline">BACK TO HOME</g-link></p>
        </section>
      </main>
    </transition>
  </Layout>
</template>

<script>
export default {
  metaInfo: {
    title: '404 - Not found',
  },
};
</script>
