const path = require('path');

const XiaohongshuPublisher = {
    async publish(content, images, mode = 'save') {
        const publisherPath = path.join(__dirname, '..', 'xiaohongshu-publisher', 'publish.js');
        
        let XiaohongshuPublisher;
        try {
            XiaohongshuPublisher = require(publisherPath);
        } catch (e) {
            throw new Error('小红书发布模块未找到，请确保xiaohongshu-publisher已安装');
        }
        
        const publisher = new XiaohongshuPublisher();
        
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
