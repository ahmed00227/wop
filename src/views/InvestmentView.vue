<template>
  <div class="page">
    <div class="investment">
        <h2>Investment</h2>
        <section class="invest__section">
           <div class="container">
                <div class="row">
                    <div class="invest__become offset-lg-1 col-lg-6">
                        <p class="become__title">How to become an investor in 2 minutes?</p>
                        <p class="become__give">We can give you your $5 right now</p>
                        <ul class="become__options">
                            <li class="options">Sign up online using the button below</li>
                            <li class="options">Add at least $5 to your invest account</li>
                            <li class="options">Start investing</li>
                        </ul>
                        <div class="become__buttons">
                            <button type="button" class="invest__button invest__button_light btn btn-light">Invest in the company</button>
                            <button type="button" class="invest__button invest__button_primary btn btn-primary">Get my $5</button>
                        </div>
                    </div>
               </div>
            </div>
        </section>
        <section class="buy__section container">
            <h3>Buy an investment with a VISA or MasterCard card</h3>
            <div class="row">
                <div class="buy__payment offset-lg-1 col-lg-10">
                    <div class="payment__element">
                        <div class="element__head">
                            <div class="element__title">BUY</div>
                            <div class="element__arrows">
                                <img src="/images/prev-button.svg" alt="" class="element__prev element_inactive"><img src="/images/next-button.svg" alt="" class="element__next">
                            </div>
                        </div>
                        <div class="element__buttons">
                            <div class="btn-group" role="group" aria-label="Basic example">
                                <button type="button" class="element__button btn btn-secondary">5%</button>
                                <button type="button" class="element__button btn btn-secondary">10%</button>
                                <button type="button" class="element__button btn btn-secondary">20%</button>
                            </div>
                        </div>
                    </div>
                    <div class="payment__element">
                        <div class="element__head">
                            <div class="element__title">FOR</div>
                            <div class="element__arrows">
                                <img src="/images/prev-button.svg" alt="" class="element__prev element_inactive"><img src="/images/next-button.svg" alt="" class="element__next">
                            </div>
                        </div>
                        <div class="element__buttons">
                            <div class="btn-group" role="group" aria-label="Basic example">
                                <button type="button" class="element__button btn btn-secondary">USD</button>
                                <button type="button" class="element__button btn btn-secondary">EUR</button>
                                <button type="button" class="element__button btn btn-secondary">BTC</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-12">
                    <div class="buy__confirmation">
                        <p class="confirmation__title">or</p>
                        <div class="confirmation__confirm">
                            <input type="text" class="confirm__input" placeholder="Enter your percent">
                            <button type="button" class="invest__button invest__button_primary btn btn-primary">Confirm</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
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
