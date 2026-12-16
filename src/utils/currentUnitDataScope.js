import { getMockUserByAccount } from '../mock/users'
import { mockUnits } from '../mock/units'

const normalize = value => String(value || '').replace(/\s+/g, '')

export const getCurrentUnitDataScope = (account = sessionStorage.getItem('username')) => {
  const user = getMockUserByAccount(account)
  if (user?.roleId !== 'UNIT_MANAGER' || !user.unit) return null

  const unit = mockUnits.find(item =>
    item.hospitalId === user.hospitalId &&
    [item.id, item.name].some(value => normalize(value) === normalize(user.unit)),
  )

  return {
    roleId: user.roleId,
    hospitalId: user.hospitalId,
    unitId: unit?.id || '__NO_MATCHING_UNIT__',
    unitName: unit?.name || user.unit,
  }
}
