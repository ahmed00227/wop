<template>
  <div class="page">
    <div class="log_in">
    <div class="container">
      <h1>Log in</h1>
      <div class="row">
        <div class="col-12 col-sm-12 col-md-12 col-lg-5 col-xl-4">
          <div class="log_in_form">
            <div class="container_header_form">
              <p class="header_form underline">Log in</p>
              <a href="/#" class="header_form">Register</a>
            </div>
            <form>
              <p>Email</p>
              <input type="text">
              <p>Password</p>
              <input type="text">
              <input class="custom_checkbox" type="checkbox" id="remember"><label for="remember">Remember</label>
              <button type="submit">Log in</button>
              <a href="/#" class="forgot">Forgot your password?</a>
            </form>
          </div>
        </div>
        <div class="col-12 col-sm-12 col-md-12 col-lg-7 col-xl-8 container-img">
          <img src="/images/rhea_ocs_10632654_medium_ds_2500 1.jpg" alt="">
          <img src="/images/rhea_ocs_10632654_medium_ds_2500 1-1.jpg" alt="">
          <img src="/images/rhea_ocs_10632654_medium_ds_2500 2.jpg" alt="">
          <img src="/images/rhea_ocs_10632654_medium_ds_2500 3.jpg" alt="">
        </div>
      </div>
    </div>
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
