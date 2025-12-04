<template>
  <header class="header">
    <div class="header__wrapper _wrapper">
      <div class="header__content">
        <div class="header__container">
          <picture><img src="/images/logo.png" class="header__logo" /></picture>
          <div class="header__main">
            <div class="header__title">
              WORLDWIDE OIL PORTAL
            </div>
            <form action="" method="get" class="header__search-forms">
              <input type="search" name="search" placeholder="Search" />
            </form>
            <nav class="header__menu">
              <ul class="header__list">
                <li class="header__item miniSel">
                  <router-link to="/" class="header__link selector">Home</router-link>
                </li>
                <div class="hiddenMenu hiddenMenu_1">
                  <li class="header__item hide">
                    <router-link to="/about" class="header__link">About us</router-link>
                  </li>
                </div>
                <li class="header__item miniSel"><a href="#" class="header__link selector">Sale</a></li>
                <div class="hiddenMenu hiddenMenu_2">
                  <li class="header__item hide"><a href="#" class="header__link">Equipment for Sale</a></li>
                  <li class="header__item hide"><a href="#" class="header__link">Business for Sale</a></li>
                </div>
                <li class="header__item"><a href="#" class="header__link">Rent</a></li>
                <li class="header__item"><a href="#" class="header__link">Service</a></li>
                <li class="header__item">
                  <router-link to="/tenders" class="header__link">Tender</router-link>
                </li>
                <li class="header__item">
                  <router-link to="/auction" class="header__link">Auction</router-link>
                </li>
                <li class="header__item"><a href="#" class="header__link">Stocks</a></li>
                <li class="header__item"><a href="#" class="header__link">Investments</a></li>
                <li class="header__item miniSel"><a href="#" class="header__link selector">Job</a></li>
                <div class="hiddenMenu hiddenMenu_3">
                  <li class="header__item hide"><a href="#" class="header__link">Job</a></li>
                  <li class="header__item hide"><a href="#" class="header__link">Freelance</a></li>
                </div>
                <li class="header__item">
                  <router-link to="/news" class="header__link">News</router-link>
                </li>
                <li class="header__item">
                  <router-link to="/branches" class="header__link">Branches</router-link>
                </li>
                <li class="header__item miniSel">
                  <router-link to="/partnership" class="header__link selector">Partnership</router-link>
                </li>
                <div class="hiddenMenu hiddenMenu_4">
                  <li class="header__item hide"><a href="#" class="header__link">My links</a></li>
                  <li class="header__item hide"><a href="#" class="header__link">Results</a></li>
                  <li class="header__item hide"><a href="#" class="header__link">About the program</a></li>
                </div>
                <li class="header__item">
                  <router-link to="/contacts" class="header__link">Contacts</router-link>
                </li>
                <li class="header__item">
                  <router-link to="/forum" class="header__link">Forum</router-link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div class="header__user user">
          <a href="#" class="user__button">
            <picture><img src="/images/icons/icons.svg" /></picture>
          </a>
        </div>
        <div class="header__burger burger">
          <div class="burger__button">
            <picture><img src="/images/icons/icons.svg" /></picture>
          </div>
          <ul class="burger__list">
            <li class="burger__item">
              <router-link to="/" class="burger__link">Home</router-link>
            </li>
            <li class="burger__item">
              <router-link to="/about" class="burger__link">About us</router-link>
            </li>
            <li class="burger__item"><a href="#" class="burger__link">Equipment for sale</a></li>
            <li class="burger__item"><a href="#" class="burger__link">Business for sale</a></li>
            <li class="burger__item"><a href="#" class="burger__link">Rent</a></li>
            <li class="burger__item"><a href="#" class="burger__link">Service</a></li>
            <li class="burger__item">
              <router-link to="/tenders" class="burger__link">Tender</router-link>
            </li>
            <li class="burger__item">
              <router-link to="/auction" class="burger__link">Auction</router-link>
            </li>
            <li class="burger__item"><a href="#" class="burger__link">Stocks</a></li>
            <li class="burger__item"><a href="#" class="burger__link">Investments</a></li>
            <li class="burger__item"><a href="#" class="burger__link">Job</a></li>
            <li class="burger__item"><a href="#" class="burger__link">Freelance</a></li>
            <li class="burger__item">
              <router-link to="/news" class="burger__link">News</router-link>
            </li>
            <li class="burger__item">
              <router-link to="/branches" class="burger__link">Branches</router-link>
            </li>
            <li class="burger__item">
              <router-link to="/contacts" class="burger__link">Contacts</router-link>
            </li>
            <li class="burger__item">
              <router-link to="/forum" class="burger__link">Forum</router-link>
            </li>
          </ul>
        </div>
      </div>
      <div class="header__info">
        <div class="header__toggle-buttons">
          <div class="header__language-picker">
            <div class="header__current-language selector">
              <i class="flag-GB"></i> EN
            </div>
            <div class="header__language-list">
              <a href="#" class="lang"><i class="flag-GB"></i> EN</a>
              <a href="#" class="lang"><i class="flag-AE"></i> AR</a>
              <a href="#" class="lang"><i class="flag-FR"></i> FR</a>
              <a href="#" class="lang"><i class="flag-RU"></i> RU</a>
            </div>
          </div>
          <div class="header__account-buttons">
            <a href="#" class="header__acount-link">Login</a>
            <span class="header__line">|</span>
            <div class="header__acount-link selector">Register</div>
            <div class="header__account-content">
              <a href="#" class="aact User">User</a>
              <a href="#" class="aact Comapny">Company</a>
            </div>
          </div>
        </div>
        <div class="header__text">
          <div class="header__info-word">
            REGISTERED
          </div>
          <div class="header__statistics">
            Companies: 20 from 9 countries<br />
            Users: 48 from 13 countries<br />
            Online: 1
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const burgerButton = document.querySelector('.burger__button')
  const burgerContent = document.querySelector('.burger__list')
  if (burgerButton && burgerContent) {
    burgerButton.addEventListener('click', () => {
      burgerContent.classList.toggle('burgerActive')
    })
  }
})
</script>


