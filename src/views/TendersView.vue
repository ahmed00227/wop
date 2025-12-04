<template>
  <div class="page">
    <div class="tendersbox">
            <div class="container">
               <div class="row row_ultra">
                   <div class="offset-sm-0 col-sm-2">
                       <div class="btn btn-outline-primary aside__button" id="aside__button">
                           Filter
                       </div>
                   </div>
               </div>
                <div class="row">
                    <aside class="col-lg-3" id="aside__container">
                        <div class="aside__container">
                            <div class="dropdown notices">
                                <button class="btn btn-secondary notices__head" type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    Region-wise Tender Notices
                                </button>
                                <div class="dropdown-menu notices__table" aria-labelledby="dropdownMenuButton">
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            African Tenders
                                          </label>
                                        </div>
                                    </div>
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            African Tenders
                                          </label>
                                        </div>
                                    </div>
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            African Tenders
                                          </label>
                                        </div>
                                    </div>
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            African Tenders
                                          </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="dropdown notices">
                                <button class="btn btn-secondary notices__head" type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    Country-wise Tender Notices
                                </button>
                                <div class="dropdown-menu notices__table" aria-labelledby="dropdownMenuButton">
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            Australian Tenders
                                          </label>
                                        </div>
                                    </div>
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            Brasilian Tenders
                                          </label>
                                        </div>
                                    </div>
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            Canadian Tenders
                                          </label>
                                        </div>
                                    </div>
                                    <div class="table__row">
                                        <div class="form-check">
                                          <input class="form-check-input" type="checkbox" value="" id="defaultCheck1">
                                          <label class="form-check-label" for="defaultCheck1">
                                            Denmark Tenders
                                          </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                    <main class="col-lg-9">
                        <div class="container">
                            <h2>Worldwide Tenders</h2>
                            <div class="row">
                                <form class="col-lg-9 col-sm-7" action="search0">
                                    <input class="input" type="text" placeholder="Search">
                                </form>
                                <div class="col-lg-3 col-sm-5">
                                    <button class="btn btn-primary " form="search0" type="submit">Find</button>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-lg-12">
                                    <h3>Global Tenders - Free to Browse the Featured Tenders Section</h3>
                                    <p>
                                        In this section of Free to View, there is no need to log in to view detailed information about international and national tenders / competitive offers, procurement news, information about projects from around the world
                                    </p>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-lg-2 offset-lg-10 offset-sm-7 col-sm-5">
                                    <button type="button" class="btn btn-danger" >Subscribe</button>
                                </div>
                            </div>
                            <div class="row">
                                <div class="offset-lg-0 col-lg-6 offset-sm-1 col-sm-10 nav__button">
                                    <button type="button" class="btn btn-primary " >Free look at the section “Popular trends”</button>
                                </div>
                                <div class="offset-lg-0 col-lg-4 col-sm-6 offset-sm-1">
                                    <nav class="trend__nav">
                                        <a href="/" class="trend__link trend__link_active">All</a>
                                        <a href="/" class="trend__link">Rent</a>
                                        <a href="/" class="trend__link">Buying</a>
                                        <a href="/" class="trend__link">Repairs</a>
                                    </nav>
                                </div>
                                <div class="offset-lg-0 col-lg-2 offset-sm-1 col-sm-4">
                                    <button type="button" class="btn btn-primary nav__button" >Exchange</button>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-lg-12">
                                      <div class="tenders__input">
                                        <div>
                                            <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Tenders By Country</button>
                                        <div class="dropdown-menu">
                                        </div>
                                        </div>
                                        <div>
                                            <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Tenders By Region</button>
                                        <div class="dropdown-menu">
                                        </div>
                                        </div>
                                        <div>
                                            <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Tenders by Sector</button>
                                        <div class="dropdown-menu">
                                        </div>
                                        </div>
                                        <div>
                                            <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Tenders By Prodcuts</button>
                                        <div class="dropdown-menu">
                                        </div>
                                        </div>
                                      </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-lg-12">
                                    <div class="table">
                                        <div class="table__row">
                                            <div class="row__type">ID</div>
                                            <div class="row__value">53</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Tender Type ID</div>
                                            <div class="row__value">BUYING</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Name of Equipment Description</div>
                                            <div class="row__value"><p>
                                                Looking to buy elevators 3 - 1/2 inch 150 ton
                                                3 - 1/2 inch 250 ton
                                                4 inch 250 ton
                                                Looking used or any cheapest elevators 50 items per every month. Please send also photos.
                                            </p></div>
                                        </div>
                                        <div class="table__row table__row_last">
                                            <div class="input-group mb-3">
                                              <div class="input-group-prepend">
                                               <button class="btn btn-danger" type="button">Send request</button>
                                                <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">More info</button>
                                                <div class="dropdown-menu">
                                                </div>
                                              </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="table">
                                        <div class="table__row">
                                            <div class="row__type">ID</div>
                                            <div class="row__value">53</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Tender Type ID</div>
                                            <div class="row__value">BUYING</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Name of Equipment Description</div>
                                            <div class="row__value"><p>
                                                Looking to buy elevators 3 - 1/2 inch 150 ton
                                                3 - 1/2 inch 250 ton
                                                4 inch 250 ton
                                                Looking used or any cheapest elevators 50 items per every month. Please send also photos.
                                            </p></div>
                                        </div>
                                        <div class="table__row table__row_last">
                                            <div class="input-group mb-3">
                                              <div class="input-group-prepend">
                                               <button class="btn btn-danger" type="button">Send request</button>
                                                <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">More info</button>
                                                <div class="dropdown-menu">
                                                </div>
                                              </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="table">
                                        <div class="table__row">
                                            <div class="row__type">ID</div>
                                            <div class="row__value">53</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Tender Type ID</div>
                                            <div class="row__value">BUYING</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Name of Equipment Description</div>
                                            <div class="row__value"><p>
                                                Looking to buy elevators 3 - 1/2 inch 150 ton
                                                3 - 1/2 inch 250 ton
                                                4 inch 250 ton
                                                Looking used or any cheapest elevators 50 items per every month. Please send also photos.
                                            </p></div>
                                        </div>
                                        <div class="table__row table__row_last">
                                            <div class="input-group mb-3">
                                              <div class="input-group-prepend">
                                               <button class="btn btn-danger" type="button">Send request</button>
                                                <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">More info</button>
                                                <div class="dropdown-menu">
                                                </div>
                                              </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="table">
                                        <div class="table__row">
                                            <div class="row__type">ID</div>
                                            <div class="row__value">53</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Tender Type ID</div>
                                            <div class="row__value">BUYING</div>
                                        </div>
                                        <div class="table__row">
                                            <div class="row__type">Name of Equipment Description</div>
                                            <div class="row__value"><p>
                                                Looking to buy elevators 3 - 1/2 inch 150 ton
                                                3 - 1/2 inch 250 ton
                                                4 inch 250 ton
                                                Looking used or any cheapest elevators 50 items per every month. Please send also photos.
                                            </p></div>
                                        </div>
                                        <div class="table__row table__row_last">
                                            <div class="input-group mb-3">
                                              <div class="input-group-prepend">
                                               <button class="btn btn-danger" type="button">Send request</button>
                                                <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">More info</button>
                                                <div class="dropdown-menu">
                                                </div>
                                              </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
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
