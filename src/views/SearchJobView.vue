<template>
  <div class="page">
    <section class="search_job">
      <div class="part_1">
        <div class="job_container">
          <h1>Job</h1>
          <p class="find">Find a vacancy</p>
          <p class="post">Post your resume</p>
          <input type="search" placeholder="Search">
          <p class="for_example">For example: programmer, sale manager</p>
          <div class="right">
            <div class="select">
              <input class="select__input" type="hidden" name="">
              <div class="select__head">New-York</div>
              <ul class="select__list" style="display: none;">
                  <li class="select__item">Lorem, ipsum.</li>
                  <li class="select__item">Amet consectetur.</li>
                  <li class="select__item">Dolor sit.</li>
              </ul>
            </div>
            <a href="/#">I am an employer <img src="/images/next 2.svg" alt=""></a>
            <button>Find resume</button>
            <p>Advanced search</p>
          </div>
        </div>
      </div>
      <div class="part_2">
        <div class="item_container">
          <div class="item">
            <img src="/images/grid 1.svg" alt="">
            <p>Jobs by Category</p>
          </div>
          <div class="item">
            <img src="/images/skyscraper 1.svg" alt="">
            <p>Jobs by city</p>
          </div>
          <div class="item">
            <img src="/images/book 1.svg" alt="">
            <p>Work for students</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from "vue"
onMounted(() => {})
</script>

<style scoped>
.page { width: 100%; padding: 20px 0; }
</style>
