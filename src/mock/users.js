import { mockRoles } from './roles'
import { mockUnits } from './units'

export const mockHospitals = [
  { id: 'EDA', name: '義大醫院' },
  { id: 'ECM', name: '義大癌醫' },
  { id: 'DACHANG', name: '大昌醫院' },
  { id: 'PINGTUNG', name: '屏東醫院' },
]

// 人員資料：受查單位主管與人員皆由這裡提供。
export const mockUsers = [
  { id: 'MGR-GROUP', account: 'MGR-GROUP', name: '藥劑部部長', roleId: 'PHARMACY_MANAGER', hospitalId: 'ALL', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'U001', account: '4D231', name: '黃嘉偉', roleId: 'PHARMACIST', hospitalId: 'EDA', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'U002', account: 'AUDIT001', name: '查核業務負責人', roleId: 'AUDIT_OWNER', hospitalId: 'EDA', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'U003', account: 'BOSS001', name: '4A藥劑部主管', roleId: 'PHARMACY_MANAGER', hospitalId: 'EDA', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'U004', account: 'WARD001', name: '4A護理部主管', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '4A護理站', password: '000000', enabled: true },
  { id: 'U005', account: '4D232', name: '李成偉', roleId: 'PHARMACIST', hospitalId: 'EDA', unit: '藥劑部', password: '000000', enabled: true },

  // Mock：保留既有受查單位主管帳號，供單位配置及改善指派使用。
  { id: 'C003A', account: 'WARD3A', name: '3A護理長林雅芬', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '3A 護理站', password: '000000', enabled: true },
  { id: 'C003B', account: 'WARD3B', name: '3B護理長陳美玲', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '3B 護理站', password: '000000', enabled: true },
  { id: 'C003C', account: 'WARD3C', name: '3C護理長張淑惠', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '3C 護理站', password: '000000', enabled: true },
  { id: 'C003D', account: 'WARD3D', name: '3D護理長黃秀琴', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '3D 護理站', password: '000000', enabled: true },
  { id: 'C003E', account: 'WARD3E', name: '3E護理長蔡佩蓉', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '3E 護理站', password: '000000', enabled: true },
  { id: 'C004A', account: 'WARD4A', name: '4A護理長李佳蓉', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '4A 護理站', password: '000000', enabled: true },
  { id: 'C004B', account: 'WARD4B', name: '4B護理長吳雅婷', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '4B 護理站', password: '000000', enabled: true },
  { id: 'C004C', account: 'WARD4C', name: '4C護理長許淑貞', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '4C 護理站', password: '000000', enabled: true },
  { id: 'CER', account: 'WARDER', name: '急診護理長周怡君', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '急診急救室', password: '000000', enabled: true },
  { id: 'COPD', account: 'WARDOPD', name: '門診護理長林慧玲', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '門診注射室', password: '000000', enabled: true },
  { id: 'COR', account: 'WARDOR', name: '手術室護理長陳麗華', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '開刀房手術區', password: '000000', enabled: true },
  { id: 'CCATH', account: 'WARDCATH', name: '心導管室護理長王婉婷', roleId: 'UNIT_MANAGER', hospitalId: 'EDA', unit: '心導管室', password: '000000', enabled: true },
  // 其他院區簽核人員：院區主管與部長共用 PHARMACY_MANAGER 角色，以院區區分。
  { id: 'AUD-ECM', account: 'AUD-ECM', name: '癌醫查核業務負責人', roleId: 'AUDIT_OWNER', hospitalId: 'ECM', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-ECM', account: 'MGR-ECM', name: '癌醫藥劑部部長', roleId: 'PHARMACY_MANAGER', hospitalId: 'ECM', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'AUD-DACHANG', account: 'AUD-DACHANG', name: '大昌查核業務負責人', roleId: 'AUDIT_OWNER', hospitalId: 'DACHANG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-DACHANG-AREA', account: 'MGR-DACHANG-A', name: '大昌院區主管', roleId: 'PHARMACY_MANAGER', hospitalId: 'DACHANG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-DACHANG', account: 'MGR-DACHANG', name: '大昌藥劑部部長', roleId: 'PHARMACY_MANAGER', hospitalId: 'DACHANG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'AUD-PINGTUNG', account: 'AUD-PINGTUNG', name: '屏東查核業務負責人', roleId: 'AUDIT_OWNER', hospitalId: 'PINGTUNG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-PINGTUNG', account: 'MGR-PINGTUNG', name: '屏東藥劑部部長', roleId: 'PHARMACY_MANAGER', hospitalId: 'PINGTUNG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'AUD-ECM-02', account: 'AUD-ECM-02', name: '癌醫查核業務負責人（二）', roleId: 'AUDIT_OWNER', hospitalId: 'ECM', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-ECM-AREA', account: 'MGR-ECM-A', name: '癌醫院區主管', roleId: 'PHARMACY_MANAGER', hospitalId: 'ECM', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'AUD-DACHANG-02', account: 'AUD-DACHANG-02', name: '大昌查核業務負責人（二）', roleId: 'AUDIT_OWNER', hospitalId: 'DACHANG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-PINGTUNG-AREA', account: 'MGR-PINGTUNG-A', name: '屏東院區主管', roleId: 'PHARMACY_MANAGER', hospitalId: 'PINGTUNG', unit: '藥劑部', password: '000000', enabled: true },
  { id: 'MGR-EDA-AREA', account: 'MGR-EDA-A', name: '義大院區主管', roleId: 'PHARMACY_MANAGER', hospitalId: 'EDA', unit: '藥劑部', password: '000000', enabled: true },
]

// Demo 使用者補充分機、Email 與職稱；正式資料由使用者管理維護。
const titleByRole = {
  PHARMACIST: '藥師', AUDIT_OWNER: '查核業務負責人',
  PHARMACY_MANAGER: '藥劑部主管', UNIT_MANAGER: '受查單位主管', UNIT_STAFF: '受查單位人員',
}
mockUsers.forEach((user, index) => {
  user.title ||= (user.name.includes('護理長') ? '護理長' : (titleByRole[user.roleId] || '人員'))
  user.extension ||= user.roleId === 'PHARMACIST' ? `5${String(index + 1).padStart(3, '0')}` : ''
  user.email ||= `${user.account.toLowerCase().replace(/[^a-z0-9]/g, '') || 'user'}@hospital.example.com`
})

// 各院區增加藥師 Mock，供藥師負責單位配置跨院區示範。
const additionalPharmacists = [
  ['U101','5D101','林雅婷','ECM'], ['U102','5D102','陳怡君','ECM'], ['U103','5D103','張家豪','ECM'],
  ['U201','6D201','許雅雯','DACHANG'], ['U202','6D202','郭俊廷','DACHANG'], ['U203','6D203','蔡佩珊','DACHANG'],
  ['U301','7D301','吳承翰','PINGTUNG'], ['U302','7D302','李佳蓉','PINGTUNG'], ['U303','7D303','周柏廷','PINGTUNG'],
  ['U006','4D233','林怡萱','EDA'], ['U007','4D234','陳柏宇','EDA'],
]
additionalPharmacists.forEach(([id, account, name, hospitalId], index) => mockUsers.push({
  id, account, name, roleId: 'PHARMACIST', hospitalId, unit: '藥劑部', title: '藥師',
  extension: `6${String(index + 1).padStart(3, '0')}`, email: `${account.toLowerCase()}@hospital.example.com`, password: '000000', enabled: true,
}))

// 每個受查單位新增三位示意人員；工號與帳號以院區及單位代碼組成，確保唯一。
const staffNames = ['林怡君', '陳柏翰', '黃詩涵', '張育誠', '李欣怡', '王俊凱', '吳佩珊', '劉冠廷', '蔡雅雯', '許家豪', '鄭淑芬', '謝承恩']
mockUnits.forEach((unit, unitIndex) => {
  const hospitalCode = { EDA: 'EDA', ECM: 'ECM', DACHANG: 'DCH', PINGTUNG: 'PT' }[unit.hospitalId]
  const unitCode = unit.id.replace(/[^A-Z0-9]/gi, '')
  for (let i = 1; i <= 3; i += 1) {
    const account = `STF${hospitalCode}${unitCode}${String(i).padStart(2, '0')}`
    const extension = `8${String(unitIndex * 3 + i).padStart(3, '0')}`
    mockUsers.push({
      id: account, account, name: staffNames[(unitIndex * 3 + i - 1) % staffNames.length],
      roleId: 'UNIT_STAFF', hospitalId: unit.hospitalId, unit: unit.name, title: '護理師', extension,
      email: `${account.toLowerCase()}@hospital.example.com`, password: '000000', enabled: true,
    })
  }
})

export const getMockUserByAccount = (account) =>
  mockUsers.find(user => user.account.toLowerCase() === String(account || '').trim().toLowerCase()) || null

export const getMockRoleName = (roleId) =>
  mockRoles.find(role => role.id === roleId)?.name || ''

export const getUsersByHospitalAndRole = (hospitalId, roleId) =>
  mockUsers.filter(user => (roleId === 'UNIT_MANAGER' ? ['UNIT_MANAGER', 'UNIT_STAFF'].includes(user.roleId) : user.roleId === roleId) && user.enabled && (user.hospitalId === hospitalId || (roleId === 'PHARMACY_MANAGER' && user.hospitalId === 'ALL')))

export const getMockUserById = (userId) => mockUsers.find(user => user.id === userId) || null

export const getMockUserProfile = (account) => {
  const user = getMockUserByAccount(account)
  if (!user) return null
  return {
    ...user,
    roleName: getMockRoleName(user.roleId),
    hospitalName: mockHospitals.find(h => h.id === user.hospitalId)?.name || '',
  }
}


export const getMockUsers = () => mockUsers

export const createMockUser = (data = {}) => {
  const account = String(data.account || '').trim()
  if (!account || mockUsers.some(user => user.account.toLowerCase() === account.toLowerCase())) return null
  const user = {
    id: `U${String(mockUsers.length + 1).padStart(3, '0')}`,
    account,
    name: String(data.name || '').trim(),
    roleId: data.roleId || 'PHARMACIST',
    hospitalId: data.hospitalId || mockHospitals[0]?.id || '',
    unit: String(data.unit || '').trim(),
    title: String(data.title || '').trim(),
    extension: String(data.extension || '').trim(),
    email: String(data.email || '').trim(),
    password: '000000',
    enabled: data.enabled !== false,
  }
  mockUsers.push(user)
  return user
}

export const updateMockUser = (userId, changes = {}) => {
  const user = getMockUserById(userId)
  if (!user) return null
  const allowed = ['name', 'roleId', 'hospitalId', 'unit', 'title', 'extension', 'email', 'enabled']
  allowed.forEach(key => { if (key in changes) user[key] = changes[key] })
  return user
}

export const resetMockUserPassword = (userId) => {
  const user = getMockUserById(userId)
  if (!user) return null
  user.password = '000000'
  return user
}
