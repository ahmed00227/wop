import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/404', name: '404', component: () => import('./views/404View.vue') },
  { path: '/Under construction', name: 'Under construction', component: () => import('./views/UnderConstructionView.vue') },
  { path: '/about', name: 'about', component: () => import('./views/AboutView.vue') },
  { path: '/admin_panel', name: 'admin_panel', component: () => import('./views/AdminPanelView.vue') },
  { path: '/auction', name: 'auction', component: () => import('./views/AuctionView.vue') },
  { path: '/branch', name: 'branch', component: () => import('./views/BranchView.vue') },
  { path: '/branches', name: 'branches', component: () => import('./views/BranchesView.vue') },
  { path: '/business_sale', name: 'business_sale', component: () => import('./views/BusinessSaleView.vue') },
  { path: '/buy_stocks', name: 'buy_stocks', component: () => import('./views/BuyStocksView.vue') },
  { path: '/contacts', name: 'contacts', component: () => import('./views/ContactsView.vue') },
  { path: '/drilling', name: 'drilling', component: () => import('./views/DrillingView.vue') },
  { path: '/equipment', name: 'equipment', component: () => import('./views/EquipmentView.vue') },
  { path: '/equipment_rent', name: 'equipment_rent', component: () => import('./views/EquipmentRentView.vue') },
  { path: '/equipment_sale', name: 'equipment_sale', component: () => import('./views/EquipmentSaleView.vue') },
  { path: '/forum', name: 'forum', component: () => import('./views/ForumView.vue') },
  { path: '/freelance', name: 'freelance', component: () => import('./views/FreelanceView.vue') },
  { path: '/freelance_1', name: 'freelance_1', component: () => import('./views/Freelance1View.vue') },
  { path: '/freelance_2', name: 'freelance_2', component: () => import('./views/Freelance2View.vue') },
  { path: '/help', name: 'help', component: () => import('./views/HelpView.vue') },
  { path: '/', name: 'index', component: () => import('./views/IndexView.vue') },
  { path: '/investment', name: 'investment', component: () => import('./views/InvestmentView.vue') },
  { path: '/job_customer', name: 'job_customer', component: () => import('./views/JobCustomerView.vue') },
  { path: '/job_freelancer', name: 'job_freelancer', component: () => import('./views/JobFreelancerView.vue') },
  { path: '/join_line', name: 'join_line', component: () => import('./views/JoinLineView.vue') },
  { path: '/links', name: 'links', component: () => import('./views/LinksView.vue') },
  { path: '/log_in', name: 'log_in', component: () => import('./views/LogInView.vue') },
  { path: '/logistic', name: 'logistic', component: () => import('./views/LogisticView.vue') },
  { path: '/news', name: 'news', component: () => import('./views/NewsView.vue') },
  { path: '/paid_services', name: 'paid_services', component: () => import('./views/PaidServicesView.vue') },
  { path: '/partnership', name: 'partnership', component: () => import('./views/PartnershipView.vue') },
  { path: '/personal_area', name: 'personal_area', component: () => import('./views/PersonalAreaView.vue') },
  { path: '/purse', name: 'purse', component: () => import('./views/PurseView.vue') },
  { path: '/reg_com_1', name: 'reg_com_1', component: () => import('./views/RegCom1View.vue') },
  { path: '/reg_com_2', name: 'reg_com_2', component: () => import('./views/RegCom2View.vue') },
  { path: '/reg_user_1', name: 'reg_user_1', component: () => import('./views/RegUser1View.vue') },
  { path: '/reg_user_2', name: 'reg_user_2', component: () => import('./views/RegUser2View.vue') },
  { path: '/results', name: 'results', component: () => import('./views/ResultsView.vue') },
  { path: '/search_job', name: 'search_job', component: () => import('./views/SearchJobView.vue') },
  { path: '/sell_stocks', name: 'sell_stocks', component: () => import('./views/SellStocksView.vue') },
  { path: '/service', name: 'service', component: () => import('./views/ServiceView.vue') },
  { path: '/tenders', name: 'tenders', component: () => import('./views/TendersView.vue') },
  { path: '/сoming_soon', name: 'сoming_soon', component: () => import('./views/СomingSoonView.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
