<template>
  <div class="page">
    <div class="job">
      <h1>Job</h1>
      <div class="container">
        <p class="header_text"><a href="/#">Find a vacancy</a> <span><a href="/#">Find resume</a></span></p>
        <h2>Glad to see you, Oleg!</h2>
        <div class="create_resume">
          <img src="/images/resume 1.svg" alt="">
          <div class="text_container">
            <p class="head">Post your resume</p>
            <p class="text">Employers can find you and offer a great job</p>
          </div>
          <button>Create resume</button>
        </div>
      </div>
      <section class="job_section">
        <div class="container">
          <div class="part_2">
            <div class="container_center">
              <div class="container_item">
                <div class="item">
                  <div class="middle">
                    <img src="/images/calculator 2.svg" alt="">
                    <p>Information about company</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/mail 1.svg" alt="">
                    <p>Design</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/calculator 2.svg" alt="">
                    <p>Personal data</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/user (2) 1.svg" alt="">
                    <p>Users</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/adress 1.svg" alt="">
                    <p>Work addresses</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/list 1.svg" alt="">
                    <p>Tests</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/calendar 1.svg" alt="">
                    <p>Event log</p>
                  </div>
                </div>
                <div class="item">
                  <div class="middle">
                    <img src="/images/logout 1.svg" alt="">
                    <p>Exit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="resources">
          <h3>Resources for you</h3>
          <div class="resources_item_container">
            <div class="resources_item">
              <a href="/#"><p>How to find a job?</p></a>
              <a href="/#"><p>How to find a job?</p></a>
            </div>
            <div class="resources_item">
              <a href="/#"><p>How to find a job?</p></a>
              <a href="/#"><p>How to find a job?</p></a>
            </div>
            <div class="resources_item">
              <a href="/#"><p>How to find a job?</p></a>
              <a href="/#"><p>How to find a job?</p></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import {onMounted} from "vue"

onMounted(() => {
})
</script>

<style scoped>
.page {
  width: 100%;
  padding: 20px 0;
}
</style>
