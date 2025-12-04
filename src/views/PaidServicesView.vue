<template>
  <div class="page">
    <section class="personal_area">
      <div class="part_1" id="part_1">
        <div class="close" id="close"></div>
        <div class="photo">
          <img src="/images/Group 97.png" alt="">
          <div class="camera"><img src="/images/camera.svg"></div>
        </div>
        <p class="name">Ivan Ivanov</p>
        <p class="job">Product manager</p>
        <div class="ellipse_container">
          <div class="ellipse"><img src="/images/mail (1) 1.svg" alt=""></div>
          <div class="ellipse"><img src="/images/phone.svg" alt=""></div>
        </div>
        <div class="subscribe">Subscribe</div>
        <div class="jobs_container">
          <a href="/#">
            <p class="jobs">Create Tender</p>
          </a>
          <a href="/#">
            <p class="jobs">Create Product</p>
          </a>
          <a href="/#">
            <p class="jobs">Business for sale</p>
          </a>
          <a href="/#">
            <p class="jobs">Load documents</p>
          </a>
          <a href="/#">
            <p class="jobs">Send requests</p>
          </a>
          <a href="/#">
            <p class="jobs">Account settings</p>
          </a>
          <div class="spoiler disabled">
            <div class="spoiler_head">Worldwide Oil jobs<img class="inactive" src="/images/next (1) 6.svg"><img class="active" src="/images/next (1) 6.svg"></div>
            <a class="spoiler_body" href="/#">
              <div>Job</div>
              <div>Freelance</div>
            </a>
          </div>
        </div>
      </div>
      <div class="paid_services">
        <button class="profile" id="profile">Profile</button>
        <h1><span>Paid</span> Services</h1>
        <a href="/">Promotion services</a>
        <div class="content">
          <h2>Want to sell your product faster?</h2>
          <p class="text">Take advantage of our additional services! This is a quick and convenient way to attract more buyers to your ad.</p>
          <div class="item_container">
            <div class="item" id="item_1">
              <p>Make a premium announcment</p>
            </div>
            <div class="item" id="item_2">
              <p>Make VIP announcment</p>
            </div>
            <div class="item" id="item_3">
              <p>Highlight ad</p>
            </div>
            <div class="item" id="item_4">
              <p>Apply service package</p>
            </div>
          </div>
          <button>Confirm</button>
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
