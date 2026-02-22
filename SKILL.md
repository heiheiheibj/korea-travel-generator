---
name: korea-travel
description: Use when needing to generate Korea travel content including Xiaohongshu posts, AI posters, and travel guides from user input.
---

# Korea Travel Content Generator

## Overview

韩国旅游内容生成器。输入旅游信息，生成小红书种草文案、AI宣传海报、旅游攻略，并可一键发布到小红书。

## When to Use

- 用户需要生成韩国旅游相关宣传内容
- 需要生成小红书种草文案
- 需要生成AI旅游海报
- 需要生成详细旅游攻略
- 需要一键发布到小红书

## 输入字段

| 字段 | 必填 | 说明 | 示例 |
|------|------|------|------|
| 目的地 | 是 | 韩国城市 | 首尔、济州岛、釜山、大邱 |
| 游玩天数 | 是 | 几天几晚 | 5天4晚、3天2晚 |
| 住宿偏好 | 是 | 住宿类型 | 五星酒店、韩屋民宿、青旅 |
| 预算范围 | 是 | 人民币预算 | 5000-8000元 |
| 出行人数 | 是 | 人员类型 | 情侣、家庭、闺蜜 |
| 旅行风格 | 是 | 主打体验 | 购物、美食、打卡、休闲、历史 |
| 出行时间 | 是 | 月份/季节 | 春季、夏季、3-5月 |
| 其它说明 | 否 | 补充信息 | 想去的具体景点等 |

## 输出内容

### 1. 小红书种草文案
- **标题**：20字内，吸引眼球
- **正文**：轻松活泼风格，大量emoji
- **标签**：#韩国旅游 #目的地 #旅行风格

### 2. AI宣传海报
- 豆包Seedream 4.5生成
- 韩风氛围感背景
- 关键信息：目的地、天数、预算

### 3. 旅游攻略
- 每日行程安排
- 推荐景点+美食
- 实用Tips（交通、签证、注意事项）

## 工作流程

```
用户输入 → 验证必填项 → 生成文案 → 生成海报 → 生成攻略 → 询问发布
                                                          ↓
                                                    发布到小红书
```

## Quick Reference

### 1. 收集用户输入
按照输入字段表格，逐一确认用户信息。

### 2. 生成内容
调用各模块生成：
- `lib/generator.js` - 生成文案和攻略
- `lib/doubao.js` - 生成AI海报

### 3. 展示结果
向用户展示生成的所有内容。

### 4. 询问发布
"需要发布到小红书吗？需要请告诉我：发布(publish)或存草稿(save)"

### 5. 发布小红书
如需发布，调用 `lib/publisher.js`：
```javascript
const publisher = require('./lib/publisher.js');
await publisher.publishXiaohongshu(content, images, mode);
```

## 环境配置

### 豆包API（已内置Key）
- API Key已内置在代码中
- 如需更新，修改 `lib/doubao.py` 中的默认key

### 小红书发布
- 确保Chrome已安装
- 创建目录：`C:\chrome_debug`
- 首次使用手动登录小红书一次

## Common Mistakes

1. **未验证必填项** - 确保7个必填字段都已填写
2. **API Key未配置** - 提前提醒用户配置环境变量
3. **图片路径错误** - 豆包生成的图片需要保存到本地再上传
4. **发布模式选错** - 首次使用建议用save模式测试

## 实现文件

- `lib/doubao.js` - 豆包API调用模块（Node.js wrapper）
- `lib/doubao.py` - 豆包API调用模块（Python实现）
- `lib/generator.js` - 文案和攻略生成模块
- `lib/publisher.js` - 小红书发布模块

## 使用示例

### 调用示例代码

```javascript
const generator = require('./lib/generator.js');
const doubao = require('./lib/doubao.js');
const publisher = require('./lib/publisher.js');

async function main() {
    // 1. 用户输入
    const inputs = {
        destination: '首尔',
        days: '5天4晚',
        accommodation: '五星酒店',
        budget: '8000-12000元',
        people: '情侣',
        style: '打卡拍照',
        time: '春季（3-5月）',
        other: '想去明洞购物'
    };
    
    // 2. 生成小红书文案
    const xiaohongshu = generator.generateXiaohongshu(inputs);
    console.log('=== 小红书文案 ===');
    console.log('标题:', xiaohongshu.title);
    console.log('正文:', xiaohongshu.content);
    console.log('标签:', xiaohongshu.tags);
    
    // 3. 生成旅游攻略
    const guide = generator.generateGuide(inputs);
    console.log('\n=== 旅游攻略 ===');
    console.log('行程:', guide.itinerary);
    console.log('景点:', guide.attractions);
    console.log('美食:', guide.food);
    console.log('Tips:', guide.tips);
    
    // 4. 生成AI海报（如有API Key）
    if (process.env.DOUBAO_API_KEY) {
        const posterUrl = await doubao.generatePoster(inputs);
        console.log('\n=== AI海报 ===');
        console.log('图片URL:', posterUrl);
    }
    
    // 5. 发布小红书（如需要）
    // await publisher.publish(xiaohongshu, ['./poster.jpg'], 'save');
}

main();
```

### 对话式使用流程

```
用户: 我想去韩国首尔玩
你: 请提供以下信息：
     1. 目的地：首尔
     2. 游玩天数：？
     3. 住宿偏好：？
     ...

用户: 首尔，5天4晚，五星酒店，8000-12000元，情侣，打卡拍照，春季
你: 好的！正在生成内容...
     [展示文案、攻略、海报]

你: 内容已生成完毕！
     是否需要发布到小红书？
     - 发布(publish)
     - 存草稿(save)
     - 不需要
```
