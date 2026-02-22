const ContentGenerator = {
    generateXiaohongshu(inputs) {
        const { destination, days, accommodation, budget, people, style, time, other } = inputs;
        
        const title = this.generateTitle(destination, people, style);
        const content = this.generateContent(inputs);
        const tags = this.generateTags(destination, style);
        
        return { title, content, tags };
    },
    
    generateTitle(destination, people, style) {
        const titles = {
            '情侣': [
                `和${destination}谈一场恋爱吧🥰`,
                `${destination}情侣游💕必打卡清单`,
                `和对象去${destination}，这篇攻略就够了！`,
                `${destination}浪漫之旅💑恋人的天堂`
            ],
            '家庭': [
                `带家人去${destination}，这篇攻略必收藏！`,
                `${destination}亲子游🏠全家出行指南`,
                `家庭出游首选${destination}！`,
                `${destination}遛娃圣地，宝妈强推！`
            ],
            '闺蜜': [
                `${destination}闺蜜打卡攻略📸`,
                `和闺蜜的${destination}之旅，太好拍了！`,
                `${destination}女孩之旅👯‍♀️快乐无边`,
                `和闺蜜去${destination}，拍不停！`
            ],
            '朋友': [
                `${destination}朋友出游攻略🉑`,
                `和朋友们去${destination}嗨起来！`,
                `${destination}团建必看！`,
                `朋友出行首选${destination}！`
            ],
            '一人': [
                `${destination}一人游超强攻略🧳`,
                `独自去${destination}，这些地方必去！`,
                `${destination}Solo旅行指南🗺️`,
                `一人${destination}，也要玩得开心！`
            ]
        };
        
        const options = titles[people] || titles['朋友'];
        return options[Math.floor(Math.random() * options.length)];
    },
    
    generateContent(inputs) {
        const { destination, days, accommodation, budget, people, style, time, other } = inputs;
        
        const intro = this.generateIntro(destination, people, style);
        const highlights = this.generateHighlights(destination, style);
        const closing = this.generateClosing(destination, budget, days);
        
        let content = intro + '\n\n' + highlights + '\n\n' + closing;
        
        if (other) {
            content += '\n\n📝 ' + other;
        }
        
        return content;
    },
    
    generateIntro(destination, people, style) {
        const intros = {
            '情侣': `💕 和男朋友/女朋友的${destination}之旅终于安排上了！\n\n一直想和对象去${destination}，这次终于实现了～`,
            '家庭': `👨‍👩‍👧‍👦 带家人来了一场说走就走的${destination}旅行！\n\n全家出游，选对地方很重要，${destination}真的太适合了！`,
            '闺蜜': `👯‍♀️ 和闺蜜的${destination}之旅快乐出发！\n\n女孩子一起出游就是开心，拍照📸吃吃吃🍨买买买🛍️！`,
            '朋友': `🧑‍🤝‍🧑 和朋友们约好的${destination}之旅终于成行！\n\n一群人的旅行就是热闹，氛围感拉满！`,
            '一人': `🧳 一个人的${destination}旅行，说走就走！\n\n独自旅行最大的好处就是自由，想去哪去哪～`
        };
        
        return intros[people] || intros['朋友'];
    },
    
    generateHighlights(destination, style) {
        const attractions = this.getAttractions(destination, style);
        
        let highlights = '🌟 必打卡景点：\n\n';
        
        attractions.forEach((attraction, index) => {
            highlights += `${index + 1}. ${attraction.name}\n   📍 ${attraction.desc}\n\n`;
        });
        
        return highlights;
    },
    
    generateClosing(destination, budget, days) {
        return `💰 费用总结：\n${days}人均预算 ${budget}，性价比超高！\n\n✅ 总之，${destination}真的值得二刷！\n姐妹们冲鸭！🏃‍♀️`;
    },
    
    generateTags(destination, style) {
        return [
            '#韩国旅游',
            `#${destination}`,
            `#${style}游`,
            '#旅行攻略',
            '#出境游',
            '#韩国旅行'
        ];
    },
    
    generateGuide(inputs) {
        const { destination, days, style, time } = inputs;
        
        const nightCount = parseInt(days.match(/(\d+)晚/)[1]) || parseInt(days.match(/(\d+)天/)[1]) - 1;
        
        const itinerary = this.generateItinerary(destination, nightCount, style);
        const attractions = this.getAttractions(destination, style);
        const food = this.getFood(destination);
        const tips = this.getTips(destination, time);
        
        return { itinerary, attractions, food, tips };
    },
    
    generateItinerary(destination, nights, style) {
        const itineraries = {
            '首尔': this.generateSeoulItinerary(nights, style),
            '济州岛': this.generateJejuItinerary(nights, style),
            '釜山': this.generateBusanItinerary(nights, style),
            '大邱': this.generateDaeguItinerary(nights, style),
            '仁川': this.generateIncheonItinerary(nights, style)
        };
        
        return itineraries[destination] || itineraries['首尔'];
    },
    
    generateSeoulItinerary(nights, style) {
        const itinerary = [];
        
        for (let i = 1; i <= Math.min(nights, 5); i++) {
            let dayPlan = {};
            
            switch(i) {
                case 1:
                    dayPlan = {
                        day: `Day 1`,
                        title: '明洞购物+东大门',
                        activities: ['明洞购物', '品尝韩式烤肉', '东大门设计广场'],
                        food: '韩式烤肉、土豆脊骨汤'
                    };
                    break;
                case 2:
                    dayPlan = {
                        day: `Day 2`,
                        title: '弘大延南洞艺术区',
                        activities: ['弘大自由市场', '延南洞咖啡街', '弘大夜店'],
                        food: '韩式炸鸡、便利店小吃'
                    };
                    break;
                case 3:
                    dayPlan = {
                        day: `Day 3`,
                        title: '景福宫+北村韩屋村',
                        activities: ['景福宫观光', '北村韩屋村', '三清洞漫步', '仁寺洞'],
                        food: '宫内午餐、土俗村参鸡汤'
                    };
                    break;
                case 4:
                    dayPlan = {
                        day: `Day 4`,
                        title: '江南+狎鸥亭',
                        activities: ['狎鸥亭罗德奥', '清潭洞', 'COEX星空图书馆', '江南夜市'],
                        food: '江南韩牛、明星餐厅'
                    };
                    break;
                case 5:
                    dayPlan = {
                        day: `Day 5`,
                        title: '南山塔+首尔站',
                        activities: ['南山首尔塔', '首尔站购物', '返程'],
                        food: '首尔站辣炒年糕'
                    };
                    break;
            }
            
            itinerary.push(dayPlan);
        }
        
        return itinerary;
    },
    
    generateJejuItinerary(nights, style) {
        const itinerary = [];
        
        for (let i = 1; i <= Math.min(nights, 4); i++) {
            let dayPlan = {};
            
            switch(i) {
                case 1:
                    dayPlan = {
                        day: `Day 1`,
                        title: '济州市区游',
                        activities: ['东门市场', '七星街', '济州岛机场附近的咖啡街'],
                        food: '海鲜锅、黑猪肉'
                    };
                    break;
                case 2:
                    dayPlan = {
                        day: `Day 2`,
                        title: '西归浦自然风光',
                        activities: ['城山日出峰', '涉地可支', '月汀里海滩'],
                        food: '海鲜面、橘子'
                    };
                    break;
                case 3:
                    dayPlan = {
                        day: `Day 3`,
                        title: '中部探秘',
                        activities: ['汉拿山登山', '山君不离', '思索之苑'],
                        food: '汉拿山炒饭、当地野菜'
                    };
                    break;
                case 4:
                    dayPlan = {
                        day: `Day 4`,
                        title: '南部休闲',
                        activities: ['中文旅游区', '泰迪熊博物馆', '返程购物'],
                        food: '鲍鱼粥、土豆炖鸡'
                    };
                    break;
            }
            
            itinerary.push(dayPlan);
        }
        
        return itinerary;
    },
    
    generateBusanItinerary(nights, style) {
        const itinerary = [];
        
        for (let i = 1; i <= Math.min(nights, 4); i++) {
            let dayPlan = {};
            
            switch(i) {
                case 1:
                    dayPlan = {
                        day: `Day 1`,
                        title: '海云台+广安里',
                        activities: ['海云台海水浴场', '广安里大桥', '海云台市场'],
                        food: '海鲜汤、烤肋排'
                    };
                    break;
                case 2:
                    dayPlan = {
                        day: `Day 2`,
                        title: '釜山札嘎其',
                        activities: ['札嘎其市场', 'BIFF广场', '南浦洞', '扎嘎其海鲜'],
                        food: '活章鱼、酱油蟹'
                    };
                    break;
                case 3:
                    dayPlan = {
                        day: `Day 3`,
                        title: '甘川文化村',
                        activities: ['甘川文化村', '太宗台', '影岛大桥'],
                        food: '猪肉汤饭、密阳冷面'
                    };
                    break;
                case 4:
                    dayPlan = {
                        day: `Day 4`,
                        title: '购物+返程',
                        activities: ['西面地下街', '乐天百货', '返程'],
                        food: '韩式炸酱面、紫菜包饭'
                    };
                    break;
            }
            
            itinerary.push(dayPlan);
        }
        
        return itinerary;
    },
    
    generateDaeguItinerary(nights, style) {
        return [
            { day: 'Day 1', title: '东城路商圈', activities: ['东城路购物', '西门市场', '药令市场'], food: '烤大肠、刀切面' },
            { day: 'Day 2', title: '八公山+桐华寺', activities: ['八公山登山', '桐华寺参拜', '大邱市民运动场'], food: '素食、韩定食' }
        ];
    },
    
    generateIncheonItinerary(nights, style) {
        return [
            { day: 'Day 1', title: '仁川中华街', activities: ['仁川中华街', '松岛中央公园', '月尾岛'], food: '炸酱面、糖醋肉' },
            { day: 'Day 2', title: '自由公园+返程', activities: ['自由公园', '仁川港', '返程'], food: '海鲜套餐' }
        ];
    },
    
    getAttractions(destination, style) {
        const attractionsMap = {
            '首尔': [
                { name: '明洞', desc: '购物天堂，化妆品和服装的天堂' },
                { name: '弘大', desc: '年轻潮流艺术区，街头表演天堂' },
                { name: '景福宫', desc: '韩国五大宫之首，历史爱好者必去' },
                { name: '北村韩屋村', desc: '传统韩屋村落，ins打卡圣地' },
                { name: '南山首尔塔', desc: '首尔标志性建筑，情侣约会圣地' },
                { name: '江南', desc: '高端购物+明星餐厅' }
            ],
            '济州岛': [
                { name: '城山日出峰', desc: '世界自然遗产，日出绝景' },
                { name: '月汀里海滩', desc: '果冻海美誉，咖啡街超美' },
                { name: '汉拿山', desc: '韩国最高峰，登山爱好者必去' },
                { name: '山君不离', desc: '秋季芦苇荡，浪漫满分' },
                { name: '中文旅游区', desc: '泰迪熊博物馆+众多景点' }
            ],
            '釜山': [
                { name: '海云台', desc: '韩国最大海水浴场，夏日狂欢' },
                { name: '甘川文化村', desc: '彩色村落，釜山圣托里尼' },
                { name: '札嘎其市场', desc: '韩国最大水产市场，海鲜天堂' },
                { name: '太宗台', desc: '海景+岩石，风景如画' },
                { name: '广安里', desc: '夜景圣地，咖啡店林立' }
            ],
            '大邱': [
                { name: '东城路', desc: '大邱明洞，购物天堂' },
                { name: '八公山', desc: '登山+自然净化' },
                { name: '桐华寺', desc: '千年古刹，宁静庄严' }
            ],
            '仁川': [
                { name: '仁川中华街', desc: '韩版唐人街特色美食' },
                { name: '松岛中央公园', desc: '未来感都市公园' },
                { name: '月尾岛', desc: '游乐园+海景' }
            ]
        };
        
        return attractionsMap[destination] || attractionsMap['首尔'];
    },
    
    getFood(destination) {
        const foodMap = {
            '首尔': ['韩式烤肉', '参鸡汤', '炸鸡啤酒', '辣炒年糕', '脊骨土豆汤', '紫菜包饭'],
            '济州岛': ['济州黑猪肉', '海鲜锅', '鲍鱼粥', '柑橘', '海鲜面'],
            '釜山': ['活章鱼', '酱油蟹', '烤肋排', '海鲜汤', '猪肉汤饭'],
            '大邱': ['烤大肠', '刀切面', '薄饺子', '韩方炸鸡'],
            '仁川': ['炸酱面', '糖醋肉', '海鲜煎饼', '炸花蟹']
        };
        
        return foodMap[destination] || foodMap['首尔'];
    },
    
    getTips(destination, time) {
        const tips = [
            '💳 交通：建议购买T-money卡，地铁公交通用',
            '📱 网络：建议租借WiFi蛋或购买韩国电话卡',
            '🛍️ 购物：明洞、东大门可支付宝/微信支付',
            '🕕 时差：韩国比中国快1小时',
            '🔌 插座：韩国是圆柱形两孔插座，记得带转换器'
        ];
        
        if (time && time.includes('春季')) {
            tips.push('🌸 春季提示：3-5月是韩国樱花季，首尔汝矣岛、济州岛都很美！');
        } else if (time && time.includes('夏季')) {
            tips.push('☀️ 夏季提示：6-8月较热，带好防晒，多喝水');
        } else if (time && time.includes('秋季')) {
            tips.push('🍁 秋季提示：9-11月枫叶红叶超美，拍照最佳时机！');
        } else if (time && time.includes('冬季')) {
            tips.push('❄️ 冬季提示：12-2月较冷，注意保暖，滑雪场开放');
        }
        
        return tips;
    }
};

module.exports = ContentGenerator;
