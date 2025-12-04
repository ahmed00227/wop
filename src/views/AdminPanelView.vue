<template>
  <div class="page">
    <section class="admin_panel">
      <div class="part_1">
        <p class="head">Create a service</p>
        <div class="input">
          <input type="text">
          <button>Confirm</button>
        </div>
        <p class="head">Create a service</p>
        <div class="input">
          <input type="text">
          <button>Confirm</button>
        </div>
      </div>
      <div class="part_2">
        <p class="head">Give a name</p>
        <div class="input">
          <input type="text">
          <button>Confirm</button>
        </div>
        <p class="head">Give a name of the service</p>
        <div class="input">
          <input type="text">
          <button>Confirm</button>
        </div>
      </div>
      <div class="part_3">
        <p class="head">Set a price for regions</p>
        <div class="input">
          <input type="text">
          <button>Confirm</button>
        </div>
        <p class="head">Set a price for regions</p>
        <div class="input">
          <input type="text">
          <button>Confirm</button>
        </div>
      </div>
      <div class="part_4">
        <div class="first">
          <p class="head">Choose a country</p>
            <div class="select">
              <input class="select__input" type="hidden" name="">
              <div class="select__head">Country</div>
              <ul class="select__list" style="display: none;">
                  <li class="select__item">Ukraine</li>
                  <li class="select__item">Russia</li>
                  <li class="select__item">USA</li>
              </ul>
            </div>
            <p class="head">Choose a country</p>
            <div class="select">
              <input class="select__input" type="hidden" name="">
              <div class="select__head">Country</div>
              <ul class="select__list" style="display: none;">
                  <li class="select__item">Ukraine</li>
                  <li class="select__item">Russia</li>
                  <li class="select__item">USA</li>
              </ul>
            </div>
        </div>
        <div class="second">
          <p class="head">Set a price</p>
          <div class="input">
            <input type="text">
            <button>Confirm</button>
          </div>
          <p class="head">Set a price</p>
          <div class="input">
            <input type="text">
            <button>Confirm</button>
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
