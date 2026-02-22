const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const net = require('net');

const XiaohongshuPublisher = {
    async ensureChromeDebugDir() {
        const chromeDebugDir = 'C:\\chrome_debug';
        
        if (!fs.existsSync(chromeDebugDir)) {
            fs.mkdirSync(chromeDebugDir, { recursive: true });
            console.log(`[发布] 已创建目录: ${chromeDebugDir}`);
        }
        
        return chromeDebugDir;
    },
    
    async checkPortAvailable(port) {
        return new Promise((resolve) => {
            const client = new net.Socket();
            
            client.setTimeout(1000);
            
            client.connect(port, '127.0.0.1', () => {
                client.destroy();
                resolve(true);
            });
            
            client.on('error', () => {
                client.destroy();
                resolve(false);
            });
            
            client.on('timeout', () => {
                client.destroy();
                resolve(false);
            });
        });
    },
    
    async startChrome(debugPort = 9222) {
        const chromeDebugDir = await this.ensureChromeDebugDir();
        
        console.log(`[发布] 正在启动Chrome (端口 ${debugPort})...`);
        
        return new Promise((resolve, reject) => {
            const chromeProcess = spawn('chrome.exe', [
                `--user-data-dir=${chromeDebugDir}`,
                `--remote-debugging-port=${debugPort}`
            ], {
                detached: true,
                stdio: 'ignore'
            });
            
            chromeProcess.unref();
            
            let attempts = 0;
            const maxAttempts = 30;
            
            const checkPort = async () => {
                const available = await this.checkPortAvailable(debugPort);
                
                if (available) {
                    console.log(`[发布] Chrome已启动 (端口 ${debugPort})`);
                    resolve(true);
                } else if (attempts < maxAttempts) {
                    attempts++;
                    setTimeout(checkPort, 1000);
                } else {
                    reject(new Error('Chrome启动超时'));
                }
            };
            
            setTimeout(checkPort, 2000);
        });
    },
    
    async publish(content, images, mode = 'save') {
        await this.ensureChromeDebugDir();
        
        const portAvailable = await this.checkPortAvailable(9222);
        
        if (!portAvailable) {
            console.log('[发布] Chrome未运行，正在启动...');
            await this.startChrome(9222);
        } else {
            console.log('[发布] Chrome已连接');
        }
        
        const publisherPath = path.join(__dirname, '..', 'xiaohongshu-publisher', 'publish.js');
        
        let XiaohongshuPublisherClass;
        try {
            XiaohongshuPublisherClass = require(publisherPath);
        } catch (e) {
            throw new Error('小红书发布模块未找到，请确保xiaohongshu-publisher已安装');
        }
        
        const publisher = new XiaohongshuPublisherClass({
            loginTimeout: 180000,
            debugPort: 9222,
            userDataDir: 'C:\\chrome_debug'
        });
        
        const fullContent = this.buildFullContent(content);
        
        await publisher.publish({
            title: content.title,
            content: fullContent,
            images: images,
            mode: mode
        });
        
        await publisher.close();
        
        return { success: true, mode: mode };
    },
    
    buildFullContent(content) {
        let fullContent = content.content;
        
        if (content.tags && content.tags.length > 0) {
            fullContent += '\n\n' + content.tags.join(' ');
        }
        
        return fullContent;
    }
};

module.exports = XiaohongshuPublisher;
