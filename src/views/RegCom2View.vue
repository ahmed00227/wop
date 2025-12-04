<template>
  <div class="page">
    <div class="log_in">
        <div class="container">
            <h1>Register</h1>
            <div class="row">
                <div class="col-12 col-sm-12 col-md-12 col-lg-5 col-xl-4">
                    <div class="log_in_form">
                        <div class="container_header_form">
                            <p class="header_form">Log in</p>
                            <a href="/#" class="header_form underline">Register</a>
                        </div>
                        <form>
                            <p>Country</p>
                            <input type="text">
                            <p>City</p>
                            <input type="text">
                            <p>Password</p>
                            <input type="text">
                            <p>Confirm Password</p>
                            <input class="password" type="text">
                            <input class="custom_checkbox" type="checkbox" id="remember"><label
                                for="remember">I agree with all service agreement</label>
                            <div class="step">
                                <span></span>
                                <span class="active_step"></span>
                            </div>
                            <button type="submit">Next</button>
                            <a href="/#" class="have_account">Do you have an account?</a>
                            <div class="account_container">
                                <a href="/#">
                                    <div class="account"><img src="/images/brands-and-logotypes 1.png" alt="">Google</div>
                                </a>
                                <a href="/#">
                                    <div class="account"><img src="/images/facebook (4) 1.png" alt="">Facebook</div>
                                </a>
                                <a href="/#">
                                    <div class="account"><img src="/images/linkedin 1.png" alt="">Linkedin</div>
                                </a>
                            </div>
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
