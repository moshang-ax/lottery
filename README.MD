# 年会抽奖

> 3D 球体抽奖程序，支持奖品配置、人员名单 Excel 导入、抽奖结果 Excel 导出

## 功能特点

- **3D 球体抽奖**：基于 Three.js CSS3D 渲染，名牌球立体旋转，支持鼠标拖拽交互
- **奖项灵活配置**：奖品类型、数量、图片均可自定义
- **人员名单导入**：通过 Excel 文件导入参与抽奖的人员信息
- **结果实时导出**：抽奖结果可实时下载为 Excel 文件
- **防重复抽取**：已中奖人员自动从球体中移除，不再参与后续抽取
- **现场重抽**：中奖人员不在现场可重新抽取
- **特别奖追加**：所有奖品抽完后，可继续抽取特别奖（红包、追加奖品等），默认每次 1 个
- **数据持久化**：刷新或重启服务不会丢失数据，仅点击「重置」按钮才会清空抽奖记录
- **节日氛围**：金色粒子飘落、烟花、红幕舞台背景等动效

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | Vue 3 + Vite |
| 3D 渲染 | Three.js（CSS3DRenderer） |
| 后端服务 | Node.js + Express |
| 数据处理 | node-xlsx（Excel 读写） |

## 快速开始

### 环境要求

- **Node.js** >= 16.14.0
- **npm** >= 8.x

### 安装依赖

```bash
# 克隆项目
cd lottery

# 安装前端依赖
cd product
npm install

# 安装后端依赖
cd ../server
npm install
```

### 启动方式

#### 开发模式（推荐调试时使用）

前端使用 Vite 开发服务器（支持热更新），自动在后台启动 Express 数据服务。

```bash
cd product
npm run dev
```

启动后访问终端提示的地址（默认 `http://localhost:9000`）。

#### 生产模式（正式活动使用）

先构建前端产物，再用 Express 托管静态文件并提供数据服务。

```bash
# 1. 构建前端
cd product
npm run build

# 2. 启动服务（默认端口 8888，端口被占用时自动切换）
npm run serve
```

或手动启动：

```bash
cd product/dist
node ../../server/index.js 8888
```

启动后访问 `http://localhost:8888`。

## 配置说明

### 1. 奖项配置

编辑 **`server/config.js`** 文件：

```js
// 奖品列表
const prizes = [
  {
    type: 0,        // 奖品类型标识，0 为特别奖占位符（不可修改），其他奖品 type 不可重复
    count: 1000,    // 奖品数量（特别奖用于兜底，建议设大）
    text: "特别奖",  // 奖项名称（显示在界面上）
    title: "",      // 奖品描述（中奖弹窗中显示）
    img: ""         // 奖品图片路径（相对于 product/public/img/）
  },
  {
    type: 1,
    count: 2,
    text: "特等奖",
    title: "iPhone 17 Pro Max",
    img: "../img/prize_1.jpg"   // 图片放在 product/public/img/ 目录下
  },
  // ... 更多奖项
];

// 每次抽取个数，与 prizes 数组一一对应
const EACH_COUNT = [1, 1, 2, 5, 10];

// 卡片上显示的公司名称
const COMPANY = "你的公司名";
```

**注意事项：**
- `type: 0` 的特别奖为系统预留项，不可删除或修改 type 值
- `EACH_COUNT` 数组长度必须与 `prizes` 数组长度一致
- 奖品图片放在 `product/public/img/` 目录下，`img` 字段填写相对路径

### 2. 抽奖名单

编辑 **`server/data/users.xlsx`** 文件，格式如下：

| 工号 | 姓名 | 部门 |
|------|------|------|
| 001 | 张三 | 技术部 |
| 002 | 李四 | 市场部 |
| 003 | 王五 | 财务部 |

**注意事项：**
- 文件名必须为 `users.xlsx`，不可修改
- 列头必须为「工号」「姓名」「部门」，不可修改
- 支持任意行数，程序会自动读取全部数据

### 3. 背景音乐

将音乐文件替换 **`product/public/data/music.mp3`** 即可。

- 格式要求：MP3
- 文件名必须为 `music.mp3`
- 界面右下角有音乐开关按钮

### 4. 奖品图片

将奖品图片放入 **`product/public/img/`** 目录，然后在 `server/config.js` 的 `prizes` 中引用：

```js
{
  type: 1,
  count: 2,
  text: "特等奖",
  title: "MacBook Pro",
  img: "../img/macbook.jpg"  // 对应 product/public/img/macbook.jpg
}
```

**支持的图片格式：** JPG、PNG、JPEG

## 目录结构

```
lottery/
├── product/                           # 前端（Vue 3 + Vite）
│   ├── index.html                     # Vite 入口页面
│   ├── vite.config.js                 # Vite 配置（含后端代理）
│   ├── package.json
│   ├── public/                        # 静态资源（构建时原样拷贝）
│   │   ├── img/                       # 奖品图片
│   │   ├── data/
│   │   │   └── music.mp3              # 背景音乐
│   │   └── lib/                       # Three.js 等全局库
│   └── src/
│       ├── main.js                    # 应用入口
│       ├── App.vue                    # 根组件
│       ├── api/index.js               # 后端接口封装
│       ├── lottery/                   # 抽奖核心逻辑
│       │   ├── engine.js              # 3D 球体引擎
│       │   └── store.js               # 全局状态管理
│       └── components/                # Vue 组件
│           ├── ControlPanel.vue       # 控制面板
│           ├── MusicControl.vue       # 音乐控制
│           ├── PrizeBar.vue           # 奖品栏
│           └── FestiveBackground.vue  # 节日背景动效
├── server/                            # 后端（Express）
│   ├── config.js                      # ⭐ 奖项配置
│   ├── server.js                      # 服务入口
│   ├── index.js                       # 启动文件
│   ├── data/
│   │   └── users.xlsx                 # ⭐ 抽奖名单
│   └── package.json
├── build.sh                           # Docker 构建脚本
├── dev.sh                             # Docker 运行脚本
├── docker-compose.yml                 # Docker Compose 配置
└── README.MD                          # 本文件
```

## Docker 部署

### 构建镜像

```bash
./build.sh [TAG]
# 例如：./build.sh v1.0
```

### 本地运行

```bash
./dev.sh [TAG]
# 默认端口：5003 -> 8888
```

### 服务器部署

```bash
# 推送镜像到 Docker Hub
./tagpush.sh [TAG]

# 服务器上启动
docker-compose up -d
```

## 常见问题

### Q: 启动后页面空白？
A: 检查浏览器控制台是否有报错，通常是依赖未安装或端口被占用。

### Q: 奖品图片不显示？
A: 确认图片路径正确，图片放在 `product/public/img/` 目录下，`config.js` 中使用 `../img/xxx.jpg` 引用。

### Q: 如何重置抽奖数据？
A: 点击界面右下角的「重置」按钮，会清空所有抽奖记录。

### Q: 端口被占用怎么办？
A: 程序会自动尝试下一个可用端口，终端会打印实际监听的端口号。

### Q: 如何修改公司名称？
A: 编辑 `server/config.js` 中的 `COMPANY` 变量。



## 预览

### 首页（所有人员卡片）

![首页](./screenshots/home.png)

### 抽奖中（3D 球体旋转）

![抽奖中](./screenshots/lottery.png)

### 中奖结果

![中奖结果](./screenshots/winner.png)

## License

MIT
