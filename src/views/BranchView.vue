<template>
  <div class="page">
    <div class="branchbox">
      <h2>Branch</h2>
      <hr>
      <main class="main container">
        <section class="person row">
          <div class="offset-lg-1 col-lg-10 col-sm-12">
            <img src="/images/ukrainemap.svg" alt="" class="ukranian">
          </div>
        </section>
        <section class="person row">
          <div class="offset-lg-1 col-lg-3 col-sm-12">
            <p class="centered">
              <img src="/images/person.svg" alt="" class="person__img">
            </p>
          </div>
          <div class="person__card offset-lg-1 col-lg-6 offset-sm-1 col-sm-10">
            <img src="/images/person.svg" alt="" class="person__img person__img_mobile">
            <div>
              <p class="person__name">Иван Сергеевич Иванов</p>
              <p class="person__status">Региональный партнёр</p>
              <p class="person__portal">Worldwide Oil Portal Ukraine</p>
              <hr>
              <div class="person__address">
                <p class="address__type">Телефон:</p>
                <hr>
                <p class="address__value">+380 99 423 21 21</p>
              </div>
              <div class="person__address">
                <p class="address__type">Email:</p>
                <hr>
                <p class="address__value">ivan@ivanov.com</p>
              </div>
              <div class="person__address">
                <p class="address__type">Страна:</p>
                <hr>
                <p class="address__value">
                  <img class="img_inline" src="/images/flag.svg" alt="">
                  Украина</p>
              </div>
              <div class="person__address">
                <p class="address__type">Город:</p>
                <hr>
                <p class="address__value">Одесса</p>
              </div>
            </div>
          </div>
        </section>
        <section class="about row">
          <div class="offset-lg-1 col-lg-10">
            <h3>About city</h3>
            <p class="">The beauty of Odessa is in Prymorsky boulevard with its beautiful buildings and the Potemkin
              Steps. Film director Eisenstein used Potemkin Steps in his film "Battleship Potemkin". The 193 steps,
              built between 1827 and 1841, descend from the statue of Duc de Richelieu. At the eastern end of Prymorsky
              boulevard Pushkin statue and a British cannon from the Crimean War stand in front of the Odessa City
              Hall. </p>
          </div>
        </section>
        <section class="spinner row">
          <div class="offset-lg-1 col-lg-10">
            <div class="slider" id="carousel">
              <div><img src="/images/carousel1.svg" alt="" id="item-1"></div>
              <div><img src="/images/carousel2.svg" alt="" id="item-2"></div>
              <div><img src="/images/carousel3.svg" alt="" id="item-3"></div>
            </div>
          </div>
        </section>
        <section class="about row">
          <div class="offset-lg-1 col-lg-10">
            <h3 class="h_right h_yellow">About country</h3>
            <p>Ukraine is a wonderful country in the East of Europe which has many treasures – long history, magnificent
              nature, hearty people. It’s quite paradoxical country – it’s very old and modern in the same time.
              According to the legends its capital was founded in V century, but Ukraine got the independence only after
              breakup of Soviet Union in 1991. According to one of the versions the centre of Europe is situated in
              Ukraine (village Dilove in Zakarpatsky region). Ukraine is the second country of the Europe by territory
              (after Russia) and fifth by population. State language is Ukrainian (which by the way is treated as one of
              the most harmonious in the world). The capital of Ukraine is Kyiv (population over 4 million people).</p>
          </div>
        </section>
        <section class="about row">
          <div class="offset-lg-1 col-lg-10">
            <h3>About oil production</h3>
            <p>The territory of Ukraine belongs to the world's oldest oil production areas. Its presence in the bowels
              of Ukraine has long been known. Back in the third century. BC e. oil manifestations were noted on the
              Kerch Peninsula. In the Carpathians in the thirteenth century. used "rock oil", ie oil, which was used for
              medical purposes and lubrication of cart wheels. Oil production, according to official sources, began in
              1771 in Kolomyia (now Ivano-Frankivsk region). Data on oil production in the Borislavsky district (Lviv
              region) date back to 1792, when 7 tons of oil were extracted from wells in the Nahuevichy district. In
              1886, the first wells were drilled in Borislav, the use of which contributed to the rapid growth of oil
              production. In 1895 a high-performance horizon was opened in Borislav - Borislav sandstone.</p>
          </div>
        </section>
        <section class="about row">
          <div class="offset-lg-2 col-lg-8">
            <img src="/images/ukrainemap.svg" alt="" class="ukranian">
            <img src="/images/grpahic.svg" alt="">
          </div>
        </section>
        <section class="about row">
          <div class="offset-lg-1 col-lg-10">
            <br>
            <br>
            <br>
            <br>
            <h3 class="h_right h_yellow">Association of Oil Producers</h3>
            <p>The largest union of the nation's gas producers. Founded in 2015. The Association's members are:
              UkrGasVydobuvannya, DTEK Naftogas, Ukrnaftoburinnya, Burisma, Smart Energy, Poltava Petroleum Company, Geo
              Alliance Group and KUB-Gas. Our goal is to promote energy and economic security of Ukraine.</p>
          </div>
          <div class="offset-lg-2 col-lg-8 col-sm-12">
            <p class="centered">
              <img src="/images/producers.svg" alt="">
            </p>
          </div>
        </section>
      </main>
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
