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
      <div class="part_2">
        <div class="personal_area_menu">
          <div class="personal_area_menu_item">
            <p>You status is: company</p>
            <img class="arrow" src="/images/arrow.svg" alt="">
          </div>
          <div class="personal_area_menu_item">
            <p>Your balance: $0</p>
            <img class="arrow" src="/images/arrow.svg" alt="">
          </div>
          <div class="personal_area_menu_item">
            <img class="photo" src="/images/Group 97.png" alt="">
            <p>Ivan Ivanov</p>
          </div>
          <div class="personal_area_menu_item">
            <img class="setting" src="/images/settings 1.svg" alt="">
            <p class="setting_text">Settings</p>
          </div>
        </div>
        <div class="operation_history_content">
          <div class="content">
            <div class="open_container">
              <div id="open_profile" class="photo_profile"><img src="/images/user (3) 2.svg" alt=""></div>
              <div class="open_history" id="open_history"><img src="/images/clock (1) 1.svg" alt=""></div>
            </div>
            <h1>You are welcome, Ivan!</h1>
            <div class="wallet_container">
              <div class="your_wallet">
                <h2><span>Your</span> wallet</h2>
                <p>Wallet replenishment</p>
                <input type="text" placeholder="1500">
                <img src="/images/$.svg" alt="">
                <button>Pay</button>
              </div>
              <div class="methods">
                <h2><span>Wallet</span> replenishment methods</h2>
                <div class="methods_item_container">
                  <div class="methods_item" id="method_1">
                    <div class="center">
                      <img src="/images/credit-card 1.svg" alt="">
                      <p class="text_1">Bank card</p>
                    </div>
                  </div>
                  <div class="methods_item" id="method_2">
                    <div class="center">
                      <img src="/images/yandex 1.svg" alt="">
                    </div>
                  </div>
                  <div class="methods_item" id="method_3">
                    <div class="center">
                      <img src="/images/google.svg" alt="">
                      <p class="text_2">Pay</p>
                    </div>
                  </div>
                  <div class="methods_item" id="method_4">
                    <div class="center">
                      <img class="paypal" src="/images/paypal 2.svg" alt="">
                    </div>
                  </div>
                  <div class="methods_item" id="method_5">
                    <div class="center">
                      <img src="/images/apple.svg" alt="">
                      <p class="text_2">Pay</p>
                    </div>
                  </div>
                  <div class="methods_item" id="method_6">
                    <div class="center">
                      <img src="/images/pay 1.svg" alt="">
                      <p class="text_1">Pay by phone</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="operation_history" id="history">
            <div class="close" id="close_history"></div>
            <h2>Operation History</h2>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price green">+1000</p>
                <p class="currency">USD</p>
              </div>
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price red">-1000</p>
                <p class="currency">USD</p>
              </div>    
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price green">+1000</p>
                <p class="currency">USD</p>
              </div>
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price red">-1000</p>
                <p class="currency">USD</p>
              </div>    
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price green">+1000</p>
                <p class="currency">USD</p>
              </div>
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price red">-1000</p>
                <p class="currency">USD</p>
              </div>    
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price green">+1000</p>
                <p class="currency">USD</p>
              </div>
            </div>
            <div class="operation_history_item">
              <img src="/images/paypal 2.svg" alt="">
              <div class="container_date">
                <p class="name_operation">Deposit PayPal</p>
                <p class="date_operation">march 15, 18:23</p>
              </div>
              <div class="container_price">
                <p class="price red">-1000</p>
                <p class="currency">USD</p>
              </div>    
            </div>
            <div class="refresh_container">
              <div class="refresh"><img src="/images/refresh 1.svg" alt=""></div>
            </div>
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
