<template>
  <header class="app-header">
    <div class="header-left">
      <div class="system-name">常備藥品查核系統 <span class="version">2.0</span></div>
      <span class="divider">/</span>
      <div class="page-title">{{ pageTitle }}</div>
    </div>

    <div class="header-right">
      <span class="hospital">📍 {{ hospital }}</span>
      <span class="divider">｜</span>
      <span class="role">👤 {{ displayName }} · {{ role }}</span>
      <button class="settings-btn" @click="router.push('/personal-settings')" aria-label="前往個人設定">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8.3 2.5h3.4l.5 1.8 1.5.9 1.8-.5 1.7 3-1.3 1.4v1.8l1.3 1.4-1.7 3-1.8-.5-1.5.9-.5 1.8H8.3l-.5-1.8-1.5-.9-1.8.5-1.7-3 1.3-1.4V9.1L2.8 7.7l1.7-3 1.8.5 1.5-.9.5-1.8Z"/><circle cx="10" cy="10" r="2.5"/></svg>
        個人設定
      </button>
      <button class="logout-btn" @click="logout">登出</button>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const hospital = ref('義大醫院')
const role = ref('藥師')
const displayName = ref('未登入')

const pageTitles = {
  '/news': '藥劑最新資訊',
  '/personal-settings': '個人設定',
  '/initial-audit': '藥師初查',
  '/audit-form': '查核表',
  '/audit-record-confirm': '查核紀錄確認',
  '/approval': '簽核作業',
  '/unit-overview': '受查單位總覽',
  '/reports/periodic': '查核進度與統計',
  '/reports/closed': '結案報表查詢',
  '/admin/roles': '角色管理',
  '/admin/users': '使用者管理',
  '/admin/workflow': '簽核流程管理',
  '/admin/unit-config': '藥師負責單位配置',
  '/settings/items': '查核項目、頻率管理',
  '/settings/units': '受查單位管理',
  '/settings/ambulance': '急救車查核管理'
}

const pageTitle = computed(() => {
  if (pageTitles[route.path]) return pageTitles[route.path]
  if (route.path.startsWith('/audit-form')) return '查核表'
  if (route.path.startsWith('/audit-record-confirm')) return '查核紀錄確認'
  return '系統首頁'
})

onMounted(() => {
  hospital.value = sessionStorage.getItem('userHospital') || '義大醫院'
  role.value = sessionStorage.getItem('userRole') || '藥師'
  displayName.value = sessionStorage.getItem('userName') || sessionStorage.getItem('username') || role.value
})

const logout = () => {
  router.push('/login')
}
</script>

<style scoped>
.app-header {
  height: 64px;
  flex: 0 0 64px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-sizing: border-box;
}
.header-left,
.header-right {
  display: flex;
  align-items: center;
}
.header-left { gap: 12px; min-width: 0; }
.system-name {
  color: #102a43;
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
}
.version {
  color: #718096;
  font-size: 13px;
  font-weight: 600;
}
.divider { color: #cbd5e0; }
.page-title {
  color: #627d98;
  font-size: 14px;
  white-space: nowrap;
}
.header-right {
  gap: 8px;
  color: #102a43;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}
.hospital { color: #627d98; }
.role { color: #102a43; }
.logout-btn {
  margin-left: 12px;
  padding: 6px 12px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background: #fff;
  color: #4a5568;
  cursor: pointer;
}
.logout-btn:hover {
  background: #f7fafc;
  color: #005088;
}
.settings-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  background: #fff;
  color: #334e68;
  cursor: pointer;
}
.settings-btn svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.settings-btn:hover { background: #f7fafc; color: #005088; }
@media (max-width: 760px) {
  .app-header { height: auto; min-height: 64px; flex: 0 0 auto; padding: 10px 14px; align-items: flex-start; gap: 8px; }
  .header-left { flex-wrap: wrap; gap: 6px; }
  .header-right { flex-wrap: wrap; justify-content: flex-end; gap: 6px; font-size: 13px; white-space: normal; }
  .hospital, .header-right > .divider { display: none; }
  .settings-btn { padding: 6px 8px; }
  .logout-btn { margin-left: 0; padding: 6px 9px; }
}
@media (max-width: 440px) {
  .system-name { font-size: 13px; }
  .page-title { font-size: 13px; }
  .header-right { max-width: 58%; }
  .role { max-width: 100%; overflow-wrap: anywhere; }
}
</style>
