<template>
  <div class="page">
    <section class="section-padding">
            <h1 class="section-title">Links</h1>
            <div class="wrap">
            <div class="section-block">
              <div class="section-block-title">
                <ul>
                  <li><a href="/#">My links</a></li>
                  <li><a href="/#">Results</a></li>
                  <li><a href="/#">About partnership</a></li>
                </ul>
              </div>
            </div>
            <div class="section__inner">
              <h2 class="section__inner-title">Refferal Links:</h2>
              <div class="section__inner-radio">
                <label class="section__inner-radio-label">
                  <input type="radio" name="radio1" class="section__inner-radio-input">
                  <span class="section__inner-radio-fake"></span>
                  <span class="section__inner-radio-text">Main page</span>
                </label>    
                <label class="section__inner-radio-label">
                  <input type="radio" name="radio1" class="section__inner-radio-input">
                  <span class="section__inner-radio-fake"></span>
                  <span class="section__inner-radio-text">Registration page</span>
                </label>
              </div>
              <div class="section__inner-cpu">
                <h3>Copy URL:</h3><input type="text" disabled="" value="https://worldwideoilportal.com">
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
