<template>
<div class="app-layout">
  <Sidebar /> 
  
  <main class="main-content">
    <AppHeader />
    <div class="page-view">
      <router-view />
    </div>
  </main>
</div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
import AppHeader from '../components/AppHeader.vue'

</script>

<style scoped>
.app-layout { display: flex; height: 100vh; overflow: hidden; }
.main-content { flex: 1; min-width: 0; display: flex; flex-direction: column; background: #f5f7f9; container-type: inline-size; text-align: left; }
.page-view { flex: 1; min-width: 0; padding: 24px 22px 32px; overflow-y: auto; overflow-x: hidden; background: #f5f7f9; box-sizing: border-box; }

/* 一般頁面共用同一個內容寬度與唯一一層外距。 */
.page-view > :deep(.approval-page),
.page-view > :deep(.audit-form-container),
.page-view > :deep(.initial-audit-container),
.page-view > :deep(.bi-page),
.page-view > :deep(.page),
.page-view > :deep(.settings-page),
.page-view > :deep(.workflow-page),
.page-view > :deep(.closed-page),
.page-view > :deep(div:not([class])) {
  width: 100%;
  max-width: none;
  min-height: 0 !important;
  margin: 0 auto;
  padding: 0 !important;
  box-sizing: border-box;
  background: transparent !important;
}

.page-view :deep(.overview-page) {
  width: 100%;
  max-width: none;
  margin: 0;
  box-sizing: border-box;
}
/* 統一一般頁面標題區的起點、字級與下方間距。 */
.page-view :deep(.page-head),
.page-view :deep(.page-header),
.page-view :deep(.page-title-row),
.page-view :deep(.overview-head),
.page-view :deep(.content-page-title) {
  margin-bottom: 20px !important;
  gap: 20px;
}
.page-view :deep(.page-head h1),
.page-view :deep(.page-head h2),
.page-view :deep(.page-header h1),
.page-view :deep(.page-title-row h1),
.page-view :deep(.overview-head h2),
.page-view :deep(.content-page-title h2) {
  margin: 0 0 6px !important;
  color: #1f2937 !important;
  font-size: 28px !important;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0;
}
.page-view :deep(.form-header .header-main h2) {
  margin: 0 !important;
  color: #1f2937;
  font-size: 26px;
  line-height: 1.3;
}
.page-view :deep(.breadcrumb) {
  display: none;
}
.page-view :deep(.page-head > div > .eyebrow),
.page-view :deep(.overview-head > div > .eyebrow) {
  display: none;
}
.page-view :deep(.page-head p),
.page-view :deep(.page-header p),
.page-view :deep(.page-title-row p),
.page-view :deep(.overview-head p) {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.5;
}

/* 一般功能頁面共用卡片外觀；紙張式查核確認頁保留原樣。 */
.page-view :deep(.approval-page .card),
.page-view :deep(.audit-form-container .card),
.page-view :deep(.initial-audit-container .card),
.page-view :deep(.bi-page .card),
.page-view :deep(.bi-page .panel),
.page-view :deep(.bi-page .query-panel),
.page-view :deep(.overview-page .panel),
.page-view :deep(.overview-page .query-panel),
.page-view :deep(.overview-page .legend-card),
.page-view :deep(.page .card),
.page-view :deep(.page .table-card),
.page-view :deep(.settings-page .card),
.page-view :deep(.settings-page .frequency-card),
.page-view :deep(.settings-page .items-card),
.page-view :deep(.workflow-page .card),
.page-view :deep(.closed-page .card),
.page-view :deep(.closed-page .page-summary),
.page-view :deep(.closed-page .stat-card) {
  border-color: #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, .05);
}

/* 藥師負責單位配置與角色管理維持雙欄，比例統一為 30/70。 */
.page-view :deep(.page .workspace) {
  width: 100%;
  max-width: none;
  grid-template-columns: minmax(0, 3fr) minmax(0, 7fr) !important;
  gap: 20px !important;
  margin: 0 auto;
}
.page-view :deep(.page .workspace > .card),
.page-view :deep(.page .workspace > .pharmacist-panel),
.page-view :deep(.workflow-page .right-content > .card) {
  border-color: #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, .05);
}
.page-view :deep(.page .workspace > .card),
.page-view :deep(.workflow-page .right-content > .card) {
  padding: 20px;
}
.page-view :deep(.card-title),
.page-view :deep(.panel-title) {
  color: #27364a;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.35;
}
@media (max-width: 900px) {
  .page-view { padding: 20px 16px 28px; }
}
@media (max-width: 560px) {
  .page-view { padding: 16px 12px 22px; }
}
@container (max-width: 980px) {
  .page-view :deep(.page .workspace) {
    grid-template-columns: minmax(0, 1fr) !important;
  }
}
</style>
