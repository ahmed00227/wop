<template>
  <div class="page">
    <section class="service">
      <div class="part_1" id="part_1">
        <div class="filter_container">
          <div class="select">
            <input class="select__input" type="hidden" name="">
            <div class="select__head">Choose continents</div>
            <ul class="select__list" style="display: none;">
                <li class="select__item">Lorem, ipsum.</li>
                <li class="select__item">Amet consectetur.</li>
                <li class="select__item">Dolor sit.</li>
            </ul>
          </div>
          <div class="select">
            <input class="select__input" type="hidden" name="">
            <div class="select__head">Choose countries</div>
            <ul class="select__list" style="display: none;">
                <li class="select__item">Lorem, ipsum.</li>
                <li class="select__item">Amet consectetur.</li>
                <li class="select__item">Dolor sit.</li>
            </ul>
          </div>
          <div class="select">
            <input class="select__input" type="hidden" name="">
            <div class="select__head">Choose type of Services</div>
            <ul class="select__list" style="display: none;">
                <li class="select__item">Lorem, ipsum.</li>
                <li class="select__item">Amet consectetur.</li>
                <li class="select__item">Dolor sit.</li>
            </ul>
          </div>
          <button>Search</button>
          <a href="/service.html">Reset</a>
        </div>
      </div>
      <div class="part_2">
        <button class="filter_button" id="filter">Filter <img src="/images/Filter.svg" alt=""></button>
        <h1>Worldwide oil portal services</h1>
        <div class="item_container">
          <a href="/#">
            <div class="item">
              <img src="/images/photo5406857432296172857 (1) 1.png" alt="">
              <p>Equipment repair service</p>
            </div>
          </a>
          <a href="/#">
            <div class="item">
              <img src="/images/shutterstock_539854030 1.jpg" alt="">
              <p>Equipment repair service</p>
            </div>
          </a>
          <a href="/#">
            <div class="item">
              <img src="/images/Без названия 2.jpg" alt="">
              <p>Equipment repair service</p>
            </div>
          </a>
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
