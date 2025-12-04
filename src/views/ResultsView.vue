<template>
  <div class="page">
    ﻿
    <div class="results">
        <h2>Results</h2>
        <section class="results__section">
            <div class="container">
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                        <tr>
                            <td><span>Customer</span></td>
                            <td><span>Name</span></td>
                            <td><span>Country</span></td>
                            <td><span>Profile</span></td>
                            <td><span>Cashback</span></td>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td></td>
                            <td>Ivan</td>
                            <td>
                                <div class="flag-UA"></div>
                                Ukraine
                            </td>
                            <td><a href="/#">link</a></td>
                            <td class="col-cashback">20 $</td>
                        </tr>
                        <tr>
                            <td></td>
                            <td>Ivan</td>
                            <td>
                                <div class="flag-UA"></div>
                                Ukraine
                            </td>
                            <td><a href="/#">link</a></td>
                            <td class="col-cashback">20 $</td>
                        </tr>
                        <tr>
                            <td></td>
                            <td>Ivan</td>
                            <td>
                                <div class="flag-UA"></div>
                                Ukraine
                            </td>
                            <td><a href="/#">link</a></td>
                            <td class="col-cashback">20 $</td>
                        </tr>
                        </tbody>
                    </table>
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
