const { spawn } = require('child_process');
const path = require('path');

const DoubaoAPI = {
    async generatePoster(inputs) {
        const { destination, days, budget, style } = inputs;
        
        console.log(`[豆包API] 正在生成${destination}海报...`);
        
        return new Promise((resolve, reject) => {
            const python = spawn('python', [
                path.join(__dirname, 'doubao.py'),
                JSON.stringify({ destination, days, budget, style })
            ], {
                env: { ...process.env, ARK_API_KEY: process.env.ARK_API_KEY || '6debed9a-6f65-4865-a58b-5bed84967558' }
            });
            
            let output = '';
            let errorOutput = '';
            
            python.stdout.on('data', (data) => {
                output += data.toString();
            });
            
            python.stderr.on('data', (data) => {
                errorOutput += data.toString();
            });
            
            python.on('close', (code) => {
                if (code !== 0) {
                    reject(new Error(`豆包API调用失败: ${errorOutput}`));
                } else {
                    const url = output.trim();
                    if (url.startsWith('http')) {
                        resolve(url);
                    } else {
                        reject(new Error(`豆包API返回格式错误: ${output}`));
                    }
                }
            });
        });
    },
    
    async downloadImage(url, savePath) {
        const response = await fetch(url);
        const buffer = await response.arrayBuffer();
        
        const fs = require('fs');
        fs.writeFileSync(savePath, Buffer.from(buffer));
        
        return savePath;
    }
};

module.exports = DoubaoAPI;
