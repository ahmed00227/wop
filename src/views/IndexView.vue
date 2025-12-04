<template>
  <div class="page">
    <section id="section-video">
        <div class="container-fluid">
            <div class="row">
                <div class="col-md-12">
                    <video autoplay="" loop="" muted="">
                        <source src="/images/video/Stigl.mp4" type="video/mp4">
                    </video>
                    <p style="margin-top: -58px; text-align: right; padding-right: 68px; padding-bottom: 18px;">
                        <a class="video-button" href="/#" role="button" style="margin-right: 30px;">Download catalog</a>
                        <a class="video-button" href="/#" role="button">Download presentation</a>
                    </p>
                </div>
            </div>
        </div>
    </section>
    <section id="product">
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <h2 class="text-center">New product</h2>
                </div>
                <div class="col-12">
                    <div class="row">
                        <div class="col-12 col-lg-3">
                            <div class="product-card text-center">
                                <img class="img-fluid" src="/images/Rectangle.png"/>
                                <div class="product-card-body text-center">
                                    <p>Drilling Rigs - Offshere</p>
                                    <a class="btn btn-outline-primary product-button">Join auction</a>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 col-lg-3">
                            <div class="product-card text-center">
                                <img class="img-fluid" src="/images/Rectangle.png"/>
                                <div class="product-card-body text-center">
                                    <p>Drilling Rigs - Offshere</p>
                                    <a class="btn btn-outline-primary product-button">Join auction</a>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 col-lg-3">
                            <div class="product-card text-center">
                                <img class="img-fluid" src="/images/Rectangle.png"/>
                                <div class="product-card-body text-center">
                                    <p>Drilling Rigs - Offshere</p>
                                    <a class="btn btn-outline-primary product-button">Join auction</a>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 col-lg-3">
                            <div class="product-card text-center">
                                <img class="img-fluid" src="/images/Rectangle.png"/>
                                <div class="product-card-body text-center">
                                    <p>Drilling Rigs - Offshere</p>
                                    <a class="btn btn-outline-primary product-button">Join auction</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section id="slider">
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <h2 class="text-center">Catalog</h2>
                </div>
                <div class="col-md-12">
                    <div class="catalog_sec">
                        <div class="catalog_slider">
                            <div class="slider_item_wrap">
                                <div class="slider_item">
                                    <div class="slider_item_bgc">
                                        <p class="slider_title">ADAPTER SPOOL 21 1/4” spacerspool</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                                        <a>Download catalog</a>
                                    </div>
                                </div>
                            </div>
                            <div class="slider_item_wrap">
                                <div class="slider_item">
                                    <div class="slider_item_bgc">
                                        <p class="slider_title">ADAPTER SPOOL 21 1/4” spacerspool</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                                        <a>Download catalog</a>
                                    </div>
                                </div>
                            </div>
                            <div class="slider_item_wrap">
                                <div class="slider_item">
                                    <div class="slider_item_bgc">
                                        <p class="slider_title">ADAPTER SPOOL 21 1/4” spacerspool</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                                        <a>Download catalog</a>
                                    </div>
                                </div>
                            </div>
                            <div class="slider_item_wrap">
                                <div class="slider_item">
                                    <div class="slider_item_bgc">
                                        <p class="slider_title">ADAPTER SPOOL 21 1/4” spacerspool</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                                        <a>Download catalog</a>
                                    </div>
                                </div>
                            </div>
                            <div class="slider_item_wrap">
                                <div class="slider_item">
                                    <div class="slider_item_bgc">
                                        <p class="slider_title">ADAPTER SPOOL 21 1/4” spacerspool</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
                                        <a>Download catalog</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from "vue"
onMounted(() => {
    // Initialize slick slider (readies used inline jQuery initialization)
    // Ensure jQuery and slick are loaded via index.html script tags added earlier
    if (typeof window !== 'undefined' && window.$ && window.$.fn && window.$.fn.slick) {
        try {
            window.$('.catalog_slider').slick({
                infinite: true,
                centerMode: true,
                slidesToShow: 2.35,
                slidesToScroll: 1,
                responsive: [
                    { breakpoint: 1000, settings: { slidesToShow: 1 } },
                    { breakpoint: 500, settings: { slidesToShow: 1, centerMode: false } }
                ]
            })
        } catch (e) {
            // fail gracefully if initialization errors
            // console.error('slick init error', e)
        }
    }
})
</script>

<style scoped>
.page { width: 100%; padding: 20px 0; }
</style>
