<template>
  <div class="page">
    <section class="personal_area">
      <div class="part_1" id="part_1">
        <div class="close" id="close"></div>

        <div class="photo">
          <img src="/images/Group 97.png" alt="photo">
          <div class="camera">
            <img src="/images/camera.svg" alt="camera" />
          </div>
        </div>

        <p class="name">Ivan Ivanov</p>
        <p class="job">Product manager</p>

        <div class="ellipse_container">
          <div class="ellipse">
            <img src="/images/mail (1) 1.svg" alt="mail" />
          </div>
          <div class="ellipse">
            <img src="/images/phone.svg" alt="phone" />
          </div>
        </div>

        <div class="subscribe">Subscribe</div>

        <div class="jobs_container">
          <a href="/#"><p class="jobs">Create Tender</p></a>
          <a href="/#"><p class="jobs">Create Product</p></a>
          <a href="/#"><p class="jobs">Business for sale</p></a>
          <a href="/#"><p class="jobs">Load documents</p></a>
          <a href="/#"><p class="jobs">Send requests</p></a>
          <a href="/#"><p class="jobs">Account settings</p></a>

          <div class="spoiler disabled">
            <div class="spoiler_head">
              Worldwide Oil jobs
              <img class="inactive" src="/images/next (1) 6.svg" alt="arrow" />
              <img class="active" src="/images/next (1) 6.svg" alt="arrow" />
            </div>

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
            <img class="arrow" src="/images/arrow.svg" alt="arrow" />
          </div>

          <div class="personal_area_menu_item">
            <p>Your balance: $0</p>
            <img class="arrow" src="/images/arrow.svg" alt="arrow" />
          </div>

          <div class="personal_area_menu_item">
            <img class="photo" src="/images/Group 97.png" alt="photo" />
            <p>Ivan Ivanov</p>
          </div>

          <div class="personal_area_menu_item">
            <img class="setting" src="/images/settings 1.svg" alt="settings" />
            <p class="setting_text">Settings</p>
          </div>

        </div>

        <div id="open_profile" class="photo_profile">
          <img src="/images/user (3) 2.svg" alt="profile" />
        </div>

        <h1>You are welcome, Ivan!</h1>

        <div class="personal_area_item">
          <h2><span>Personal</span> information</h2>

          <div class="item_container">
            <div class="item"><h3>First and last name</h3><p>Ivan Ivanov</p></div>
            <div class="item"><h3>Position</h3><p>Product manager</p></div>
            <div class="item"><h3>Company</h3><p>Worldwide Oil Ukraine</p></div>
            <div class="item"><h3>Birthday</h3><p>21.06.1975</p></div>
            <div class="item"><h3>Age</h3><p>45</p></div>

            <!-- Fixed invalid src="/" -->
            <div class="item">
              <h3>Country</h3>
              <p>
                <img
                    src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
                    alt="flag"
                />
                Ukraine
              </p>
            </div>

            <div class="item"><h3>City</h3><p>Odessa</p></div>
          </div>
        </div>

        <div class="personal_area_item">
          <h2><span>Contacts</span></h2>

          <div class="item_container">
            <div class="item"><h3>Work phone</h3><p>+380 99 023-42-54</p></div>
            <div class="item"><h3>Mobile phone</h3><p>+380 99 032-42-62</p></div>

            <div class="item">
              <h3>E-mail</h3>
              <p>Kiev, st.Ukrainskaya,<br />4, floor 10, room 201</p>
            </div>

            <div class="item"><h3>Skype</h3><p>ivanov1975</p></div>
            <div class="item"><h3>Telegram</h3><p>@ivan1975</p></div>

            <!-- Fixed invalid src="/" -->
            <div class="item">
              <h3>Whats Up</h3>
              <p>
                <img
                    src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
                    alt="whatsapp"
                />
                +380 99 023-42-54
              </p>
            </div>
          </div>
        </div>

        <a href="/#" class="change_information">
          Change information
          <img src="/images/next (1) 4.png" alt="next" />
        </a>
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
