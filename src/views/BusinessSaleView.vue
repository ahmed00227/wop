<template>
  <div class="page">
    ﻿
    <div class="business">
        <div class="container">
            <div class="row" business__button>
                <aside class="col-lg-3 col-sm-12" id="aside0">
                    <button class="aside__showbutton aside__showbutton_close equipment__button_outline_primary btn bth-outline-primary"
                            id="asidebtn01">Close
                    </button>
                    <div class="aside__options">
                        <div class="aside__search">
                            <input class="aside__field field_search" placeholder="Search keyword">
                        </div>
                        <div class="aside__dropdown_menu dropdown-menu" aria-labelledby="dropdownMenuButton">
                            <a class="dropdown-item" href="/#">Action</a>
                            <a class="dropdown-item" href="/#">Another action</a>
                            <a class="dropdown-item" href="/#">Something else here</a>
                        </div>
                        <p class="aside__text">
                            Category
                        </p>
                        <div class="aside__dropdown dropdown">
                            <button class="aside__field btn btn-secondary" type="button" id="dropdownMenuButton"
                                    data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                Select category
                            </button>
                            <div class="aside__dropdown_menu dropdown-menu" aria-labelledby="dropdownMenuButton">
                                <a class="dropdown-item" href="/#">Action</a>
                                <a class="dropdown-item" href="/#">Another action</a>
                                <a class="dropdown-item" href="/#">Something else here</a>
                            </div>
                        </div>
                        <button type="button" class="equipment__button equipment__button_primary btn btn-primary">Search
                        </button>
                        <button type="button"
                                class="equipment__button equipment__button_secondary btn btn-secondary">Reset
                        </button>
                    </div>
                </aside>
                <main class="col-lg-9">
                    <button class="aside__showbutton business__button_outline_primary btn bth-outline-primary"
                            id="asidebtn0">Filter
                    </button>
                    <h2>Business for Sale</h2>
                    <div class="container">
                        <div class="row">
                            <div class="main__view col-lg-4">
                                <div class="view-as">View as: <img class="view__img" id="view-as-grid"
                                                                   src="/images/grid-view.svg" alt=""> <img class="view__img"
                                                                                                           id="view-as-lines"
                                                                                                           src="/images/line-view.svg"
                                                                                                           alt=""></div>
                                <span class="showing">Showing 1-2 of 2 items in 1 pages</span>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-lg-12">
                                <div class="business__container">
                                    <section class="main__section">
                                        <div class="row">
                                            <div class="col-md-7 col-12 business__info">
                                                <div class="business__city">
                                                    Moscow, Russia
                                                    <div class="flag-RU"></div>
                                                </div>
                                                <div class="business__img">
                                                    <img src="/images/equipment.svg" alt="">
                                                </div>
                                                <div class="business__description">
                                                    <h3>
                                                        Manufacturer Of Patented Natural Resources Exploration Device Technology
                                                    </h3>
                                                    <p>
                                                        The company is both a manufacturer and distributor for the patented seismoelectric instruments used for oil, gas, and groundwater exploration. This technology is used to quantify oil, gas, and groundw...
                                                    </p>
                                                    <div class="description__link">
                                                        <a href="/#">More details</a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="col-md-3 col-6 business__details">
                                                <div class="business__detail">
                                                    Asking Price: <strong>On request</strong>
                                                </div>
                                                <div class="business__detail">
                                                    Revenue: <strong>On request</strong>
                                                </div>
                                                <div class="business__detail">
                                                    Cash flow: <strong>On request</strong>
                                                </div>
                                                <div class="business__detail">
                                                    Lease: <strong>On request</strong>
                                                </div>
                                            </div>
                                            <div class="col-md-2 col-6 business__buttons">
                                                <a href="/#" class="business__button business__button_danger">Contact seller</a>
                                                <a href="/#" class="business__button business__button_primary">Save</a>
                                            </div>
                                        </div>
                                    </section>
                                    <section class="main__section">
                                        <div class="row">
                                            <div class="col-md-7 col-12 business__info">
                                                <div class="business__city">
                                                    Moscow, Russia
                                                    <div class="flag-RU"></div>
                                                </div>
                                                <div class="business__img">
                                                    <img src="/images/equipment.svg" alt="">
                                                </div>
                                                <div class="business__description">
                                                    <h3>
                                                        Manufacturer Of Patented Natural Resources Exploration Device Technology
                                                    </h3>
                                                    <p>
                                                        The company is both a manufacturer and distributor for the patented seismoelectric instruments used for oil, gas, and groundwater exploration. This technology is used to quantify oil, gas, and groundw...
                                                    </p>
                                                    <div class="description__link">
                                                        <a href="/#">More details</a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="col-md-3 col-12 business__details">
                                                <div class="business__detail">
                                                    Asking Price: <strong>On request</strong>
                                                </div>
                                                <div class="business__detail">
                                                    Revenue: <strong>On request</strong>
                                                </div>
                                                <div class="business__detail">
                                                    Cash flow: <strong>On request</strong>
                                                </div>
                                                <div class="business__detail">
                                                    Lease: <strong>On request</strong>
                                                </div>
                                            </div>
                                            <div class="col-md-2 col-12 business__buttons">
                                                <a href="/#" class="business__button business__button_danger">Contact seller</a>
                                                <a href="/#" class="business__button business__button_primary">Save</a>
                                            </div>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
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
