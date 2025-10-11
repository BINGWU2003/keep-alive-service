import type { Express, Request, Response } from 'express'

import process from 'node:process'
import axios from 'axios'
import cors from 'cors'
import express from 'express'
import 'dotenv/config'

const app: Express = express()

const PORT = process.env.PORT || 3000
const TARGET_URL = process.env.TARGET_URL || 'http://localhost:3000'
const POLL_INTERVAL = process.env.POLL_INTERVAL || 10000

// 中间件
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 路由
app.get('/', (req: Request, res: Response) => {
  res.json({
    code: 200,
    success: true,
    data: {
      message: '欢迎使用TypeScript Express服务器！',
      timestamp: new Date().toISOString(),
    },
  })
})

async function pollServer() {
  const currentTime = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })
  try {
    const response = await axios.get(TARGET_URL)

    if (response.status === 200) {
      // eslint-disable-next-line no-console
      console.log(`[${currentTime}] 轮询成功！服务器状态: ${response.status} - ${response.statusText}`)
      // 如果需要，你可以打印出服务器返回的数据
      // eslint-disable-next-line no-console
      console.log('服务器响应:', JSON.stringify(response.data))
    }
    else {
      console.warn(`[${currentTime}] 轮询完成，但服务器状态异常: ${response.status} - ${response.statusText}`)
    }
  }
  catch (error) {
    console.error(`[${currentTime}] 轮询失败:`, error)
  }
}

// 404处理
app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    code: 404,
    success: false,
    message: '路由未找到',
    data: {
      path: req.originalUrl,
    },
  })
})

app.listen(PORT, async () => {
  // eslint-disable-next-line no-console
  console.log(`服务器运行在 http://localhost:${PORT}`)
  // eslint-disable-next-line no-console
  console.log('启动服务器防休眠脚本...')
  // eslint-disable-next-line no-console
  console.log(`轮询间隔: ${POLL_INTERVAL}ms`)
  // eslint-disable-next-line no-console
  console.log(`轮询地址: ${TARGET_URL}`)
  pollServer()
  setInterval(pollServer, Number(POLL_INTERVAL))
})

export default app
