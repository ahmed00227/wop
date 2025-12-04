<template>
  <div class="page">
    <section class="main">
        <div class="main-text">
          <p class="main-text__title">Logistic</p>
        </div>
        <div class="main__wrapper">
          <form action="#" class="form">
            <div class="form__item">
              <select name="" id="" class="select">
                <option value="Choose countries">Choose countries</option>
              </select>
            </div>
            <div class="form__item">
              <input type="text" class="form__input" placeholder="Choose logistic companies">
            </div>
            <div class="form__item form__item--checkbox">
              <div class="checkbox">
                <img src="/images/icons/ship.svg" alt="">
                <input type="radio" name="" id="">
              </div>
              <div class="checkbox">
                <img src="/images/icons/train.svg" alt="">
                <input type="radio" name="" id="">
              </div>
              <div class="checkbox">
                <img src="/images/icons/plane.svg" alt="">
                <input type="radio" name="" id="">
              </div>
              <div class="checkbox">
                <p>Other</p>
                <input type="radio" name="" id="">
              </div>
            </div>
            <div class="form__item">
              <input type="text" class="form__input" placeholder="Choose the departure point">
            </div>
            <div class="form__item">
              <input type="text" class="form__input" placeholder="Choose the receive point">
            </div>
          </form>
          <div class="google-maps">Google Maps</div>
          <div class="info">
            <img src="/images/icons/danger.svg" alt="" class="info__danger">
            <p class="info__desc">Your search returned 135 companies. Please fill out the form in order to send your company
              a request for all companies in one click and you will receive the answers of all companies to your email in
              your account</p>
          </div>
          <form action="" class="form form--border">
            <p class="form__title">
              Fill out the request form
            </p>
            <div class="form__wrapper">
              <div class="form__item">
                <select name="" id="" class="select">
                  <option value="">Choose the loading point </option>
                </select>
              </div>
              <div class="form__item">
                <select name="" id="" class="select">
                  <option value="">Choose the delivery point</option>
                </select>
              </div>
              <div class="form__item form__item--checkbox">
                <div class="checkbox">
                  <img src="/images/icons/ship.svg" alt="">
                  <input type="radio" name="" id="">
                </div>
                <div class="checkbox">
                  <img src="/images/icons/train.svg" alt="">
                  <input type="radio" name="" id="">
                </div>
                <div class="checkbox">
                  <img src="/images/icons/plane.svg" alt="">
                  <input type="radio" name="" id="">
                </div>
                <div class="checkbox">
                  <p>Other</p>
                  <input type="radio" name="" id="">
                </div>
              </div>
              <div class="form__item">
                <textarea name="" id="" cols="30" rows="10" placeholder="Cargo description"></textarea>
              </div>
              <div class="form__item">
                <select name="" id="" class="select">
                  <option value="">Shipping name</option>
                </select>
              </div>
              <div class="form__item form__item--mobile-select">
                <input type="text" class="form__input" placeholder="Cargo dimensions">
                <select name="" id="" class="select">
                  <option value="">Cargo dimensions</option>
                </select>
              </div>
              <div class="form__item">
                <input type="text" class="form__input" placeholder="Cargo volume">
              </div>
              <div class="form__item form__item--mobile-input">
                <input type="text" class="form__input" placeholder="Type of loading">
                <select name="" id="" class="select">
                  <option value="">Type of loading</option>
                </select>
              </div>
              <div class="form__item">
                <input type="text" class="form__input" placeholder="Cargo weight">
              </div>
              <div class="form__item">
                <input type="text" class="form__input" placeholder="Number of seats">
              </div>
            </div>
          </form>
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
