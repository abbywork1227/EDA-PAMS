<template>
  <section class="personal-settings">
    <!-- <div class="page-head"><div><h1>個人設定</h1><p>管理密碼與代理人設定</p></div></div> -->

    <section class="card settings-card" aria-labelledby="password-title">
      <div class="section-heading"><div><h2 id="password-title">變更密碼</h2>
        <!-- <p>請輸入目前密碼並設定新密碼。</p> -->
      </div></div>
      <form class="password-form" @submit.prevent="changePassword" novalidate>
        <label class="field"><span>目前密碼</span><input v-model="passwordForm.current" type="password" autocomplete="current-password" placeholder="請輸入目前密碼" /></label>
        <label class="field"><span>新密碼</span><input v-model="passwordForm.next" type="password" autocomplete="new-password" placeholder="請輸入新密碼" /></label>
        <label class="field"><span>確認新密碼</span><input v-model="passwordForm.confirm" type="password" autocomplete="new-password" placeholder="請再次輸入新密碼" /></label>
        <div class="form-actions"><button class="primary-btn" type="submit">變更密碼</button><p v-if="passwordMessage" class="feedback" :class="passwordMessage.type" role="status">{{ passwordMessage.text }}</p></div>
      </form>
    </section>

    <section class="card settings-card" aria-labelledby="delegate-title">
      <div class="section-heading"><div><h2 id="delegate-title">代理人設定</h2>
        <!-- <p>設定同院區、同單位人員作為代理人。</p> -->
      </div></div>
      <div class="current-delegate">
        <span class="label">目前代理人</span>
        <template v-if="currentDelegate"><strong>{{ currentDelegate.name }}</strong><span>{{ currentDelegate.title || '人員' }}<template v-if="currentDelegate.extension">・分機 {{ currentDelegate.extension }}</template><template v-if="currentDelegate.email">・{{ currentDelegate.email }}</template></span></template>
        <span v-else class="empty-state">尚未設定代理人</span>
      </div>
      <div class="delegate-form">
        <label class="field"><span>選擇代理人</span><select v-model="selectedDelegateId" :disabled="!currentUser || !delegateOptions.length"><option value="">請選擇同單位人員</option><option v-for="person in delegateOptions" :key="person.id" :value="person.id">{{ person.name }}（{{ person.title || '人員' }}）</option></select></label>
        <p v-if="!currentUser" class="helper">目前登入帳號沒有對應的 Mock 人員資料，無法依院區及單位提供代理人選項。</p>
        <p v-else-if="!delegateOptions.length" class="helper">目前單位沒有其他可設定的 Mock 人員。</p>
        <div class="form-actions delegate-actions">
          <button class="primary-btn" type="button" :disabled="!selectedDelegateId || selectedDelegateId === currentDelegateId" @click="saveDelegate">儲存設定</button>
          <button class="secondary-btn" type="button" :disabled="!currentDelegateId" @click="cancelDelegate">取消代理設定</button>
          <p v-if="delegateMessage" class="feedback" :class="delegateMessage.type" role="status">{{ delegateMessage.text }}</p>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { getMockUserByAccount, getMockUserProfile, getMockUsers } from '../mock/users'

const account = sessionStorage.getItem('username') || ''
const currentUser = computed(() => getMockUserProfile(account))
const normalizeUnit = value => String(value || '').replace(/\s+/g, '')
const delegateOptions = computed(() => {
  if (!currentUser.value) return []
  return getMockUsers().filter(user => user.enabled && user.id !== currentUser.value.id && user.hospitalId === currentUser.value.hospitalId && normalizeUnit(user.unit) === normalizeUnit(currentUser.value.unit))
})
const storageKey = `personalSettings:${account || 'guest'}`
const currentDelegateId = ref('')
const selectedDelegateId = ref('')
const delegateMessage = ref(null)
const passwordMessage = ref(null)
const passwordForm = ref({ current: '', next: '', confirm: '' })
const currentDelegate = computed(() => delegateOptions.value.find(user => user.id === currentDelegateId.value) || null)

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
    const savedId = delegateOptions.value.some(user => user.id === saved.delegateId) ? saved.delegateId : ''
    currentDelegateId.value = savedId
    selectedDelegateId.value = savedId
  } catch {
    currentDelegateId.value = ''
    selectedDelegateId.value = ''
  }
})
watch(currentDelegateId, value => { selectedDelegateId.value = value })

const changePassword = () => {
  passwordMessage.value = null
  const { current, next, confirm } = passwordForm.value
  if (!current || !next || !confirm) {
    passwordMessage.value = { type: 'error', text: '請完整填寫所有密碼欄位。' }
    return
  }
  if (next !== confirm) {
    passwordMessage.value = { type: 'error', text: '新密碼與確認新密碼不一致。' }
    return
  }
  const user = getMockUserByAccount(account)
  if (!user) {
    passwordMessage.value = { type: 'error', text: '目前登入帳號沒有對應的 Mock 人員資料，無法驗證目前密碼。' }
    return
  }
  let savedPassword = ''
  try { savedPassword = localStorage.getItem(`mockPassword:${account}`) || '' } catch { /* 使用記憶體 Mock 密碼 */ }
  if ((savedPassword || user.password) !== current) {
    passwordMessage.value = { type: 'error', text: '目前密碼不正確，請重新確認。' }
    return
  }
  user.password = next
  try { localStorage.setItem(`mockPassword:${account}`, next) } catch { /* 無法使用瀏覽器儲存時仍保留記憶體 Mock 設定 */ }
  passwordForm.value = { current: '', next: '', confirm: '' }
  passwordMessage.value = { type: 'success', text: '密碼已成功變更。' }
}

const saveDelegate = () => {
  delegateMessage.value = null
  const chosen = delegateOptions.value.find(user => user.id === selectedDelegateId.value)
  if (!chosen) {
    delegateMessage.value = { type: 'error', text: '請選擇有效的同院區、同單位代理人。' }
    return
  }
  currentDelegateId.value = chosen.id
  try { localStorage.setItem(storageKey, JSON.stringify({ delegateId: chosen.id })) } catch { /* 記憶體設定仍可用於目前頁面 */ }
  delegateMessage.value = { type: 'success', text: '代理人設定已儲存。' }
}

const cancelDelegate = () => {
  if (!currentDelegateId.value) return
  if (!window.confirm('確定要取消目前的代理人設定嗎？')) return
  currentDelegateId.value = ''
  selectedDelegateId.value = ''
  try { localStorage.removeItem(storageKey) } catch { /* 記憶體設定仍可用於目前頁面 */ }
  delegateMessage.value = { type: 'success', text: '代理人設定已取消。' }
}
</script>

<style scoped>
.personal-settings { width: 100%; max-width: 980px; margin: 0 auto; color: #27364a; }
.page-head { margin-bottom: 20px; }
.page-head h1 { margin: 0 0 6px; color: #1f2937; font-size: 28px; line-height: 1.3; }
.page-head p, .section-heading p { margin: 0; color: #64748b; font-size: 14px; }
.settings-card { margin-bottom: 20px; padding: 22px 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #fff; box-shadow: 0 1px 4px rgba(15, 23, 42, .05); }
.section-heading { margin-bottom: 20px; }
.section-heading h2 { margin: 0 0 6px; color: #27364a; font-size: 18px; font-weight: 700; }
.password-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 20px; }
.field { display: flex; min-width: 0; flex-direction: column; gap: 7px; color: #334e68; font-size: 14px; font-weight: 600; }
.field input, .field select { width: 100%; min-height: 42px; padding: 9px 11px; border: 1px solid #cbd5e0; border-radius: 7px; outline: none; background: #fff; color: #27364a; font: inherit; font-weight: 400; box-sizing: border-box; }
.field input:focus, .field select:focus { border-color: #2680a8; box-shadow: 0 0 0 3px rgba(38, 128, 168, .12); }
.form-actions { grid-column: 1 / -1; display: flex; align-items: center; flex-wrap: wrap; gap: 10px; min-height: 40px; }
.primary-btn, .secondary-btn { min-height: 38px; padding: 8px 15px; border-radius: 7px; cursor: pointer; font: inherit; font-size: 14px; font-weight: 600; }
.primary-btn { border: 1px solid #005b87; background: #005b87; color: #fff; }
.primary-btn:hover:not(:disabled) { background: #00476b; }
.secondary-btn { border: 1px solid #cbd5e0; background: #fff; color: #475569; }
.secondary-btn:hover:not(:disabled) { background: #f8fafc; }
button:disabled { cursor: not-allowed; opacity: .5; }
.feedback { margin: 0; font-size: 14px; }
.feedback.success { color: #16803c; }
.feedback.error { color: #c2413b; }
.current-delegate { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 14px; margin-bottom: 20px; padding: 14px 16px; border-radius: 8px; background: #f7fafc; }
.current-delegate .label { width: 100%; color: #64748b; font-size: 13px; }
.current-delegate strong { color: #1f2937; font-size: 16px; }
.current-delegate > span:not(.label) { color: #64748b; font-size: 14px; overflow-wrap: anywhere; }
.empty-state { color: #64748b; }
.delegate-form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; max-width: 560px; }
.delegate-actions { margin-top: 2px; }
.helper { margin: 0; color: #64748b; font-size: 13px; line-height: 1.5; }
@media (max-width: 620px) {
  .settings-card { padding: 18px 16px; }
  .password-form { grid-template-columns: minmax(0, 1fr); }
  .form-actions { align-items: flex-start; }
  .page-head h1 { font-size: 24px; }
}
</style>
