<template>
  <div class="page">
    <div class="freelance">
    <h1>Worldwide freelance</h1>
    <section class="freelance_section">
      <div class="container">
        <div class="row">
          <div class="col-12 col-sm-12 col-md-8 col-lg-8 col-xl-6 first">
            <div class="container_nav">
              <a href="/#">Work</a>
              <a href="/#">Freelancers</a>
              <a href="/#">Your portfolio</a>
              <a href="/#">Your feedback</a>
              <a href="/#">Your resume</a>
            </div>
            <h2>You are welcome, Denys!</h2>
            <div class="search_select">
              <div class="container_search">
                <p>Find your order</p>
                <p>You are a freelancer</p>
                <div class="search">
                  <input type="search" placeholder="Search">
                  <button type="submit">Find</button>
                </div>
              </div>
              <div class="select">
                <input class="select__input" type="hidden" name="">
                <div class="select__head">Web-design</div>
                <ul class="select__list" style="display: none;">
                    <li class="select__item">Lorem, ipsum.</li>
                    <li class="select__item">Amet consectetur.</li>
                    <li class="select__item">Dolor sit.</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-12 col-md-4 col-lg-4 col-xl-6 second">
            <img src="/images/Group 97.png" alt="">
          </div>
        </div>
      </div>
    </section>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue"
onMounted(() => {})
</script>

<style scoped>
.page { width: 100%; padding: 20px 0; }
</style>
