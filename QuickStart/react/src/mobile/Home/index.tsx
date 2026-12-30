import React, { useState } from 'react'
import styles from './index.module.less'
import classnames from 'classnames/bind'
import { useHome } from 'hooks/useHome'
import { Input, Form, Tabs } from 'antd-mobile'
import LLMBotIcon from 'assets/llm.png'
import OptionPicker from 'components/OptionPicker'
import CustomAppConfig from 'components/CustomAppConfig'
const cx = classnames.bind(styles)

const environments = [
  { value: '4', label: '开发环境 DEV' },
  { value: '3', label: '测试环境 FAT' },
  { value: '2', label: '仿真环境 SIM' },
  { value: '1', label: '生产环境 PRO' }
]

const Home = () => {
  const [env, setEnv] = useState(() => localStorage.getItem('env') || '3')
  const [curTab, setCurTab] = useState('all')

  const { list, llmbotList } = useHome()
  const [form] = Form.useForm()

  const toPath = (item: any) => {
    const values = form.getFieldsValue()
    const basePath = curTab === 'llmbot' ? '/llmbot' : '/game'
    console.log('[ values ] >', values)
    let url = `${basePath}/${item.mgId}?orientation=${item.orientation}`
    if (values.roomId) {
      url += `&roomId=${values.roomId}`
    }
    if (values.userId) {
      url += `&userId=${values.userId}`
    }
    if (values.language) {
      url += `&language=${values.language}`
    }
    console.log(url)

    location.href = url
  }

  const changeEnv = (value: string) => {
    setEnv(value)
    localStorage.setItem('env', value)
  }

  return (
    <div className={cx('container')}>
      <Form form={form} layout='horizontal' className={cx('form')}>
        <Form.Item label='房间 ID' name='roomId'>
          <Input placeholder='请输入房间 ID' clearable />
        </Form.Item>
        <Form.Item label='语言' name='language'>
          <Input placeholder='请输入语言代码，如 zh-CN' clearable />
        </Form.Item>
        <Form.Item label='用户 ID' name='userId'>
          <Input clearable placeholder='请输入用户 ID' />
        </Form.Item>
      </Form>
      <div className={cx('settings')}>
        <div className={cx('environment')}>
          <div>运行环境</div>
          <OptionPicker title='选择运行环境' options={environments} value={env} onChange={changeEnv} />
        </div>
        <CustomAppConfig />
      </div>
      {/* 游戏列表 */}
      <Tabs className={cx('tabs')} onChange={(key) => setCurTab(key)}>
        <Tabs.Tab title='全部' key='all'>
          <div className={cx('game-list')}>
            {
              list.map((item: any) => {
                return (
                  <a onClick={() => toPath(item)} key={item.mgId} className={cx('game-item')}>
                    {
                      item.llmbot && <span className={cx('llmbot')}><img className={cx('llmbot-game')} src={LLMBotIcon} alt="" /></span>
                    }
                    <img className={cx('game-logo')} src={item.scenePic} alt="" />
                    <div className={cx('game-title')}>{item.gameName}</div>
                  </a>
                )
              })
            }
          </div>
        </Tabs.Tab>
        <Tabs.Tab title='LLMBOT' key='llmbot'>
          <div className={cx('game-list')}>
            {
              llmbotList.map((item: any) => {
                return (
                  <a onClick={() => toPath(item)} key={item.mgId} className={cx('game-item')}>
                    {
                      item.llmbot && <span className={cx('llmbot')}><img className={cx('llmbot-game')} src={LLMBotIcon} alt="" /></span>
                    }
                    <img className={cx('game-logo')} src={item.scenePic} alt="" />
                    <div className={cx('game-title')}>{item.gameName}</div>
                  </a>
                )
              })
            }
          </div>
        </Tabs.Tab>
      </Tabs>
    </div>
  )
}

export default Home
