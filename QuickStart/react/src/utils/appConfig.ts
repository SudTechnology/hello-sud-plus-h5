import { appMap } from 'data/app'

interface CustomAppConfig {
  appId: string
  appKey: string
  enabled: boolean
}

const defaultAppId = '1461564080052506636'

export const getCustomAppConfig = (): CustomAppConfig | null => {
  try {
    const config = JSON.parse(localStorage.getItem('customAppConfig') || 'null')
    if (typeof config?.appId !== 'string' || typeof config?.appKey !== 'string' ||
      !config.appId.trim() || !config.appKey.trim()) {
      return null
    }
    return {
      appId: config.appId.trim(),
      appKey: config.appKey.trim(),
      enabled: config.enabled === true
    }
  } catch {
    return null
  }
}

export const getPresetAppId = (presetAppId = localStorage.getItem('localAppId') || defaultAppId) =>
  Object.prototype.hasOwnProperty.call(appMap, presetAppId)
    ? presetAppId as keyof typeof appMap
    : defaultAppId

export const saveCustomAppConfig = (config: CustomAppConfig) => {
  localStorage.setItem('customAppConfig', JSON.stringify(config))
}

export const selectApp = (value: string) => {
  // 以最新保存的凭据为准，避免旧页面将另一页更新的自定义配置写回。
  const custom = getCustomAppConfig()
  const useCustom = value === 'custom'
  if (!useCustom) {
    localStorage.setItem('localAppId', getPresetAppId(value))
  }
  if (custom && custom.enabled !== useCustom) {
    saveCustomAppConfig({ ...custom, enabled: useCustom })
  }
}

export const getPresetAppConfig = (presetAppId?: string) => {
  const appId = getPresetAppId(presetAppId)
  return { appId, appKey: appMap[appId].appKey }
}

export const getAppConfig = (presetAppId?: string) => {
  const customConfig = getCustomAppConfig()
  if (customConfig?.enabled) {
    return { appId: customConfig.appId, appKey: customConfig.appKey }
  }

  return getPresetAppConfig(presetAppId)
}
