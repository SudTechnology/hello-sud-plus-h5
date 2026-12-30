import React, { useEffect, useState } from 'react'
import { Button, Form, Input, Modal } from 'antd-mobile'
import { EditSOutline } from 'antd-mobile-icons'
import OptionPicker, { PickerOption } from 'components/OptionPicker'
import { appMap } from 'data/app'
import { getCustomAppConfig, getPresetAppId, saveCustomAppConfig, selectApp } from 'utils/appConfig'
import styles from './index.module.less'

const readSelection = () => ({
  presetId: getPresetAppId(),
  savedConfig: getCustomAppConfig()
})

const CustomAppConfig = () => {
  const [visible, setVisible] = useState(false)
  const [{ presetId, savedConfig }, setSelection] = useState(readSelection)
  const isCustom = savedConfig?.enabled
  const options: PickerOption[] = Object.keys(appMap).map(id => ({ value: id, label: id }))
  if (savedConfig) options.unshift({ value: 'custom', label: savedConfig.appId, badge: '自定义' })

  useEffect(() => {
    const refresh = () => setSelection(readSelection())
    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === 'customAppConfig' || event.key === 'localAppId') refresh()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', refresh)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])

  const chooseApp = (value: string) => {
    selectApp(value)
    setSelection(readSelection())
  }

  const saveConfig = (values: { appId: string, appKey: string }) => {
    saveCustomAppConfig({ appId: values.appId.trim(), appKey: values.appKey.trim(), enabled: true })
    setSelection(readSelection())
    setVisible(false)
  }

  return (
    <>
      <div className={styles.heading}>
        <span>App ID{isCustom && <span className={styles.badge}>自定义</span>}</span>
        {isCustom && <button type='button' onClick={() => chooseApp(presetId)}>切回预设</button>}
        <button
          type='button' onClick={() => setVisible(true)}
          aria-label={savedConfig ? '编辑自定义配置' : '自定义 App 配置'}
        >
          <EditSOutline />{isCustom ? '编辑' : '自定义 App 配置'}
        </button>
      </div>
      <OptionPicker
        title='选择 App ID'
        options={options}
        value={isCustom ? 'custom' : presetId}
        onChange={chooseApp}
      />
      <Modal
        className={styles.modal}
        visible={visible}
        title='自定义 App 配置'
        showCloseButton
        closeOnMaskClick
        destroyOnClose
        onClose={() => setVisible(false)}
        content={
          <>
            <p className={styles.status} role='status'>当前使用：{savedConfig?.enabled ? '自定义配置' : '预设配置'}</p>
            <Form
              className={styles.editor}
              layout='vertical'
              initialValues={savedConfig || { appId: '', appKey: '' }}
              onFinish={saveConfig}
              footer={
                <Button block type='submit' color='primary'>保存并启用</Button>
              }
            >
              <Form.Item label='AppID' name='appId' rules={[{ required: true, whitespace: true, message: '请输入 AppID' }]}>
                <Input aria-label='自定义 AppID' placeholder='请输入 AppID' autoComplete='off' clearable />
              </Form.Item>
              <Form.Item label='AppKey' name='appKey' rules={[{ required: true, whitespace: true, message: '请输入 AppKey' }]}>
                <Input aria-label='自定义 AppKey' type='password' placeholder='请输入 AppKey' autoComplete='off' clearable />
              </Form.Item>
            </Form>
          </>
        }
      />
    </>
  )
}

export default CustomAppConfig
