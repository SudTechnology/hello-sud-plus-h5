import { SDKGameView } from "QuickStart"
import { useEffect, useState } from "react"
import type { getAppConfig } from 'utils/appConfig'

interface GameDetailOptions {
  goBack?: (data: any) => void
  appConfig?: ReturnType<typeof getAppConfig>
}

export const useGameDetail = (gameId: string, roomId: string, language: string, userId?: string | null, { goBack, appConfig }: GameDetailOptions = {}) => {
  const [SudSDK, setSudSDK] = useState<SDKGameView>()
  // 页面挂载后进行sdk初始化
  useEffect(() => {
    // 要挂载的元素
    const root = document.getElementById('game')
    const detailUserId = userId || Math.floor((Math.random() + 1) * 10000).toString()
    if (root) {
      const nsdk = new SDKGameView({ root, gameRoomId: roomId, gameId, userId: detailUserId, language, appConfig })

      nsdk.setSudFSMMGListener({
        onGameStarted() {
          const gameConf = localStorage.getItem('gameconfig')
          if (gameConf) {
            const gameConfData = JSON.parse(gameConf)
            console.log('[ gameConfData hd data] >', gameConfData)
            if (gameConfData.ui.hd && gameConfData.ui.hd.show) {
              // 高清适配处理
              const gameView = document.getElementById('game')
              gameView?.classList.add('hd')
            }
            if (gameConfData.ui.root_bg_color) {
              const gameTopContainer = document.getElementById('game-top-container')
              // @ts-ignore
              gameTopContainer.style.backgroundColor = gameConfData.ui.root_bg_color
            }
          }
        },
        onGameMGCommonGameBackLobby(handle, data) {
          // 返回游戏大厅
          console.log('onGameMGCommonGameBackLobby', data)

          goBack && goBack(data)
        }
      })
      // 自定义loading
      // nsdk.beforeInitSdk = function (SudMGP) {
      //   return new Promise(() => {
      //     SudMGP.getSudCfg().setShowCustomLoading(true)
      //   })
      // }
      // nsdk.sudFSMMGDecorator.onGameLoadingProgress = function (stage: number, retCode: number, progress: number) {
      //   console.log(stage, retCode, progress, '自定义进度')
      // }
      setSudSDK(nsdk)
      nsdk.login(detailUserId)
    }
  }
  , [])
  return {
    SudSDK
  }
}
