<template>
  <div class="page">
    <div class="jobline">
        <div class="container">
            <div class="row aside__row">
                <div class="offset-sm-0 col-sm-2">
                    <div class="btn btn-outline-primary aside__button" id="aside__button">
                        Filter
                    </div>
                </div>
            </div>
            <div class="row">
                <aside class="col-lg-3" id="aside__container">
                    <div class="aside__container">
                        <form action="find" class="find_form">
                            <div class="filter">
                                <label class="filter__label" for="">Category</label>
                                <div class="dropdown">
                                    <button class="btn btn-secondary dropdown-toggle input" type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        Select a category
                                    </button>
                                    <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
                                        <a class="dropdown-item" href="/#">Action</a>
                                        <a class="dropdown-item" href="/#">Another action</a>
                                        <a class="dropdown-item" href="/#">Something else here</a>
                                    </div>
                                </div>
                            </div>
                            <div class="filter">
                                <label class="filter__label" for="">Model</label><input class="input" type="text">
                            </div>
                            <div class="filter">
                                <label class="filter__label" for="">Current Bid</label><input class="input" type="text">
                            </div>
                            <div class="filter">
                                <label class="filter__label" for="">Price</label><input class="input" type="text">
                            </div>
                            <div class="filter">
                                <label class="filter__label" for="">Location</label><input class="input" type="text">
                            </div>
                            <div class="filter">
                                <label class="filter__label" for="">Seller</label><input class="input" type="text">
                            </div>
                            <div class="filter-full">
                                <button type="button" class="btn btn-primary btn-form">Search</button>
                            </div>
                        </form>
                    </div>
                </aside>
                <main class="col-lg-9">
                    <h2>Join Auction</h2>
                    <div class="container">
                        <section class="row">
                            <div class="col-lg-4">
                                <div class="view-as">View as: <img id="view-as-grid" src="/images/grid-view.svg" alt=""> <img id="view-as-lines" src="/images/line-view.svg" alt=""></div>
                                <span class="showing">Showing 1-2 of 2 items in 1 pages</span>
                            </div>
                            <div class="offset-lg-5 col-lg-3 offset-sm-2 col-sm-8 post-showing">
                                <button type="button" class="btn btn-primary">Add all to watch list</button>
                            </div>
                        </section>
                        <section class="row">
                            <div class="col-lg-12 lot-container">
                                <div class="lot-grid lot-grid_first">
                                    <div class="lot__img lot__entity"><img src="/images/lot.svg" alt=""></div>
                                    <div class="lot__entity entity_id">
                                        <div class="lot__id"><span>41169</span></div>
                                        <div class="lot__watchlist">
                                            <a href="/#" class="active">Watch list</a>
                                        </div>
                                    </div>
                                    <div class="lot__entity entity_category">
                                        <div class="lot__category">Drilling Rigs - Offshore</div>
                                    </div>
                                    <div class="lot__entity entity_location">
                                        <div class="lot__location"></div>
                                    </div>
                                    <div class="lot__entity entity_price">
                                        <div class="lot__price">10000</div>
                                    </div>
                                    <div class="lot__entity entity_start">
                                        <div class="lot__start">2020-06-04  16:50:00</div>
                                    </div>
                                    <div class="lot__entity entity_end">
                                        <div class="lot__end">2020-06-04  16:50:00</div>
                                        <div class="lot__aware">TO MAKE A BID PLEASE ADD DEPOSIT</div>
                                        <a href="/" class="lot__click">Click here</a>
                                    </div>
                                    <div class="lot__entity entity_buttons">
                                        <div class="lot__buttons">
                                            <div class="time-left">
                                                <div>
                                                    <div class="left_days">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_hours">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_minutes">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_seconds">25</div>
                                                </div>
                                            </div>
                                            <div class="lot-buttons">
                                                <button type="button" class="btn btn-danger">Buy for 100000$</button>
                                                <button type="button" class="btn btn-primary">Bid now</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="lot-grid">
                                    <div class="lot__img lot__entity"><img src="/images/lot.svg" alt=""></div>
                                    <div class="lot__entity entity_id">
                                        <div class="lot__id"><span>41169</span></div>
                                        <div class="lot__watchlist"><a href="/#">Watch list</a></div>
                                    </div>
                                    <div class="lot__entity entity_category">
                                        <div class="lot__category">Drilling Rigs - Offshore</div>
                                    </div>
                                    <div class="lot__entity entity_location">
                                        <div class="lot__location"></div>
                                    </div>
                                    <div class="lot__entity entity_price">
                                        <div class="lot__price">10000</div>
                                    </div>
                                    <div class="lot__entity entity_start">
                                        <div class="lot__start">2020-06-04  16:50:00</div>
                                    </div>
                                    <div class="lot__entity entity_end">
                                        <div class="lot__end">2020-06-04  16:50:00</div>
                                        <div class="lot__aware">TO MAKE A BID PLEASE ADD DEPOSIT</div>
                                        <a href="/" class="lot__click">Click here</a>
                                    </div>
                                    <div class="lot__entity entity_buttons">
                                        <div class="lot__buttons">
                                            <div class="time-left">
                                                <div>
                                                    <div class="left_days">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_hours">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_minutes">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_seconds">25</div>
                                                </div>
                                            </div>
                                            <div class="lot-buttons">
                                                <button type="button" class="btn btn-danger">Buy for 100000$</button>
                                                <button type="button" class="btn btn-primary">Bid now</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="lot-grid">
                                    <div class="lot__img lot__entity"><img src="/images/lot.svg" alt=""></div>
                                    <div class="lot__entity entity_id">
                                        <div class="lot__id"><span>41169</span></div>
                                        <div class="lot__watchlist"><a href="/#">Watch list</a></div>
                                    </div>
                                    <div class="lot__entity entity_category">
                                        <div class="lot__category">Drilling Rigs - Offshore</div>
                                    </div>
                                    <div class="lot__entity entity_location">
                                        <div class="lot__location"></div>
                                    </div>
                                    <div class="lot__entity entity_price">
                                        <div class="lot__price">10000</div>
                                    </div>
                                    <div class="lot__entity entity_start">
                                        <div class="lot__start">2020-06-04  16:50:00</div>
                                    </div>
                                    <div class="lot__entity entity_end">
                                        <div class="lot__end">2020-06-04  16:50:00</div>
                                        <div class="lot__aware">TO MAKE A BID PLEASE ADD DEPOSIT</div>
                                        <a href="/" class="lot__click">Click here</a>
                                    </div>
                                    <div class="lot__entity entity_buttons">
                                        <div class="lot__buttons">
                                            <div class="time-left">
                                                <div>
                                                    <div class="left_days">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_hours">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_minutes">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_seconds">25</div>
                                                </div>
                                            </div>
                                            <div class="lot-buttons">
                                                <button type="button" class="btn btn-danger">Buy for 100000$</button>
                                                <button type="button" class="btn btn-primary">Bid now</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="lot-grid">
                                    <div class="lot__img lot__entity"><img src="/images/lot.svg" alt=""></div>
                                    <div class="lot__entity entity_id">
                                        <div class="lot__id"><span>41169</span></div>
                                        <div class="lot__watchlist"><a href="/#">Watch list</a></div>
                                    </div>
                                    <div class="lot__entity entity_category">
                                        <div class="lot__category">Drilling Rigs - Offshore</div>
                                    </div>
                                    <div class="lot__entity entity_location">
                                        <div class="lot__location"></div>
                                    </div>
                                    <div class="lot__entity entity_price">
                                        <div class="lot__price">10000</div>
                                    </div>
                                    <div class="lot__entity entity_start">
                                        <div class="lot__start">2020-06-04  16:50:00</div>
                                    </div>
                                    <div class="lot__entity entity_end">
                                        <div class="lot__end">2020-06-04  16:50:00</div>
                                        <div class="lot__aware">TO MAKE A BID PLEASE ADD DEPOSIT</div>
                                        <a href="/" class="lot__click">Click here</a>
                                    </div>
                                    <div class="lot__entity entity_buttons">
                                        <div class="lot__buttons">
                                            <div class="time-left">
                                                <div>
                                                    <div class="left_days">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_hours">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_minutes">25</div>
                                                </div>
                                                <div>
                                                    <div class="left_seconds">25</div>
                                                </div>
                                            </div>
                                            <div class="lot-buttons">
                                                <button type="button" class="btn btn-danger">Buy for 100000$</button>
                                                <button type="button" class="btn btn-primary">Bid now</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <nav class="row">
                            <div class="col-lg-12 paginator">
                                <a href="/" class="paginator__entry">1</a>
                                <a href="/" class="paginator__entry">2</a>
                                <a href="/" class="paginator__entry">3</a>
                                <a href="/" class="paginator__entry">4</a>
                                <a href="/" class="paginator__entry paginator__entry_dots">...</a>
                                <a href="/" class="paginator__entry">30</a>
                            </div>
                        </nav>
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
