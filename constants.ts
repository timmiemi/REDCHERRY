
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle, Language } from './types';

export const BRAND_NAME_EN = 'Red Cherry';
export const BRAND_NAME_ZH = '红果咖啡';

export const CONTACT_INFO = {
  phone: '+86 18752061695',
  email: '3919668551@qq.com',
  // PLEASE REPLACE THIS URL WITH YOUR ACTUAL WECHAT QR CODE IMAGE URL
  wechatQR: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=RedCherryCoffeeContact', 
};

export const TRANSLATIONS = {
  zh: {
    nav: {
      shop: '选购',
      science: '播客&视频',
      about: '品牌故事',
      journal: '咖啡志',
      cart: '购物车'
    },
    hero: {
      badge: '生豆贸易 • 熟豆定制',
      title: '红果咖啡',
      subtitle: '连接产地与杯测桌的桥梁。',
      cta: '探索豆单',
      scroll: '滑动'
    },
    about: {
      title: '全产业链咖啡专家',
      p1: '红果咖啡致力于构建从种子到杯子的完整生态。我们不仅是烘焙商，更是生豆贸易商。',
      p2: '无论是寻找微批次生豆的家庭烘焙爱好者，还是需要稳定出品的大型连锁店，我们都能提供专业的解决方案。',
      location: '红果咖啡实验室',
      terroir_title: '全球寻豆',
      terroir_desc: '我们的寻豆师深入产区，带回最具风土特色的生豆。从埃塞俄比亚的野性花香到哥伦比亚的实验处理法。',
      edu_title: '知识分享',
      edu_desc: '通过我们的视频播客，分享关于咖啡品种、处理法、烘焙曲线及冲煮理论的深度科普。'
    },
    products: {
      title: '产品系列',
      subtitle: '生豆现货 · 熟豆零售 · 商业定制',
      categories: ['全部', '生豆 (零售)', '生豆 (大宗)', '熟豆 (零售)', '熟豆 (定制)'],
      addToCart: '加入购物车',
      viewDetails: '查看详情',
      back: '返回商店',
      features: '产品特性'
    },
    journal: {
      eyebrow: '行业洞察',
      title: '咖啡志',
      back: '返回列表'
    },
    cart: {
      title: '您的购物车',
      empty: '购物车是空的',
      subtotal: '小计',
      checkout: '去结算',
      remove: '移除',
      note: '大宗交易请联系客服获取最新报价单。'
    },
    science: {
      eyebrow: '红果播客',
      title: '咖啡科普影像',
      desc: '收录往期 Bilibili 精选视频与深度访谈，探索咖啡背后的科学与人文。',
      watch_now: '立即观看',
      episodes: '往期节目',
      duration: '时长'
    },
    checkout: {
        title: '联系下单',
        back: '返回商店',
        scan_title: '添加微信客服',
        scan_desc: '为确保最佳赏味期与物流安排，请直接联系客服下单。',
        steps: ['扫描上方二维码添加好友', '发送购物车截图或商品清单', '客服将确认金额并安排发货'],
        summary: '订单摘要',
        total: '预估总计',
        contact_details: '联系方式'
    }
  },
  en: {
    nav: {
      shop: 'Shop',
      science: 'Podcast',
      about: 'About',
      journal: 'Journal',
      cart: 'Cart'
    },
    hero: {
      badge: 'Green Trading • Custom Roasting',
      title: 'Red Cherry',
      subtitle: 'The bridge between the farm and the cupping table.',
      cta: 'View Offerings',
      scroll: 'Scroll'
    },
    about: {
      title: 'Full Chain Experts',
      p1: 'Red Cherry Coffee builds an ecosystem from seed to cup. We are not just roasters; we are green bean traders.',
      p2: 'Whether you are a home roaster seeking micro-lots or a chain requiring consistent custom blends, we have the solution.',
      location: 'Red Cherry Lab',
      terroir_title: 'Global Sourcing',
      terroir_desc: 'Our green buyers travel deep into origins to bring back beans with distinct terroir. From Ethiopian florals to Colombian experimental processes.',
      edu_title: 'Knowledge Share',
      edu_desc: 'Through our video podcasts, we share deep dives into varieties, processing methods, roast curves, and brewing theory.'
    },
    products: {
      title: 'Our Offerings',
      subtitle: 'Green Spot · Roasted Retail · B2B Custom',
      categories: ['All', 'Green (Retail)', 'Green (Bulk)', 'Roasted (Retail)', 'Roasted (Custom)'],
      addToCart: 'Add to Cart',
      viewDetails: 'View Details',
      back: 'Back to Shop',
      features: 'Specs'
    },
    journal: {
      eyebrow: 'Insights',
      title: 'The Journal',
      back: 'Back to Journal'
    },
    cart: {
      title: 'Your Cart',
      empty: 'Your cart is empty.',
      subtotal: 'Subtotal',
      checkout: 'Checkout',
      remove: 'Remove',
      note: 'For bulk orders, please contact us for a quote.'
    },
    science: {
      eyebrow: 'Red Cherry Podcast',
      title: 'Coffee Science & Culture',
      desc: 'A collection of our Bilibili episodes and deep conversations exploring the science behind the bean.',
      watch_now: 'Watch Now',
      episodes: 'Episodes',
      duration: 'Duration'
    },
    checkout: {
        title: 'Contact to Order',
        back: 'Back to Shop',
        scan_title: 'Connect via WeChat',
        scan_desc: 'To ensure quality and arrange shipping, please process your order with our specialist.',
        steps: ['Scan the QR code to add us on WeChat', 'Send a screenshot of your cart', 'We will confirm payment and shipping'],
        summary: 'Order Summary',
        total: 'Estimated Total',
        contact_details: 'Contact Details'
    }
  }
};

export const getProducts = (lang: Language): Product[] => {
  const isZh = lang === 'zh';
  
  return [
    // Green Retail
    {
      id: 'g1',
      name: isZh ? '【生豆】埃塞俄比亚 耶加雪菲 G1' : 'Green: Ethiopia Yirgacheffe G1',
      tagline: isZh ? '水洗 · 柑橘 · 茉莉花' : 'Washed. Citrus. Jasmine.',
      description: isZh ? '适合家庭烘焙的高品质生豆。经典的水洗耶加风味，干净明亮。' : 'High-quality green beans for home roasters. Classic washed profile.',
      price: 18,
      category: isZh ? '生豆 (零售)' : 'Green (Retail)',
      imageUrl: 'https://images.pexels.com/photos/2061384/pexels-photo-2061384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      features: isZh ? ['产季：2024', '含水率：11.5%', '包装：1kg真空装', '建议烘焙：浅烘'] : ['Crop: 2024', 'Moisture: 11.5%', 'Pack: 1kg Vacuum', 'Rec Roast: Light']
    },
    {
      id: 'g2',
      name: isZh ? '【生豆】哥伦比亚 厌氧日晒' : 'Green: Colombia Anaerobic',
      tagline: isZh ? '玫瑰 · 荔枝 · 朗姆酒' : 'Rose. Lychee. Rum.',
      description: isZh ? '考卡山谷粉红波旁种。96小时厌氧发酵，风味极其浓郁。' : 'Pink Bourbon from Cauca. 96h Anaerobic fermentation.',
      price: 35,
      category: isZh ? '生豆 (零售)' : 'Green (Retail)',
      imageUrl: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      features: isZh ? ['产季：2024', '处理：厌氧日晒', '包装：500g真空装', '建议烘焙：浅中'] : ['Crop: 2024', 'Process: Anaerobic', 'Pack: 500g Vacuum', 'Rec Roast: Light-Med']
    },
    // Green Bulk
    {
      id: 'gb1',
      name: isZh ? '【大宗生豆】巴西 喜拉多 17/18目' : 'Bulk Green: Brazil Cerrado 17/18',
      tagline: isZh ? '商用基底 · 坚果 · 巧克力' : 'Commercial Base. Nutty. Choco.',
      description: isZh ? '整麻袋大宗供应。适合意式拼配基底，稳定性极高。价格为每公斤单价，60kg起售。' : 'Full sack supply. Perfect for espresso blends. Price per kg, MOQ 60kg.',
      price: 8,
      category: isZh ? '生豆 (大宗)' : 'Green (Bulk)',
      imageUrl: 'https://images.pexels.com/photos/1303082/pexels-photo-1303082.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      features: isZh ? ['规格：60kg/袋', '产地：米纳斯', '等级：NY2', '用途：拼配基底'] : ['Spec: 60kg/bag', 'Origin: Minas', 'Grade: NY2', 'Use: Blend Base']
    },
    // Roasted Retail
    {
      id: 'r1',
      name: isZh ? '【熟豆】红果一号 意式拼配' : 'Roasted: Red Cherry No.1 Blend',
      tagline: isZh ? '深烘 · 焦糖 · 奶油' : 'Dark. Caramel. Cream.',
      description: isZh ? '我们的店用招牌拼配。巴西与云南的完美结合，油脂丰富，奶咖融合度高。' : 'Our signature house blend. Perfect combination of Brazil and Yunnan.',
      price: 20,
      category: isZh ? '熟豆 (零售)' : 'Roasted (Retail)',
      imageUrl: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      features: isZh ? ['烘焙度：深烘', '适合：意式/摩卡壶', '风味：黑巧、奶油', '规格：500g'] : ['Roast: Dark', 'For: Espresso/Moka', 'Notes: Dark Choco', 'Size: 500g']
    },
    {
      id: 'r2',
      name: isZh ? '【熟豆】花魁 7.0' : 'Roasted: Hambela 7.0',
      tagline: isZh ? '草莓 · 奶油 · 热带水果' : 'Strawberry. Cream. Tropical.',
      description: isZh ? '2024产季新豆。极其强烈的草莓香气，干净度极佳。' : '2024 New Crop. Intense strawberry aroma with great clarity.',
      price: 28,
      category: isZh ? '熟豆 (零售)' : 'Roasted (Retail)',
      imageUrl: 'https://images.pexels.com/photos/4923033/pexels-photo-4923033.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      features: isZh ? ['烘焙度：浅烘', '适合：手冲', '风味：草莓、百香果', '规格：200g'] : ['Roast: Light', 'For: Pour over', 'Notes: Strawberry', 'Size: 200g']
    },
    // Roasted Custom (B2B)
    {
      id: 'rc1',
      name: isZh ? '【商业定制】OEM 挂耳咖啡代工' : 'B2B: Drip Bag OEM Service',
      tagline: isZh ? '自有品牌 · 极速出货' : 'Private Label. Fast Ship.',
      description: isZh ? '为咖啡馆、酒店、企业提供挂耳咖啡定制服务。从生豆选择到包装设计的一站式服务。' : 'Drip bag customization for cafes, hotels, and corporates.',
      price: 500,
      category: isZh ? '熟豆 (定制)' : 'Roasted (Custom)',
      imageUrl: 'https://images.pexels.com/photos/8062543/pexels-photo-8062543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      features: isZh ? ['起订量：1000包', '周期：7天', '服务：设计+生产', '样品：可提供'] : ['MOQ: 1000 pcs', 'Lead Time: 7 Days', 'Service: Design+Prod', 'Sample: Available']
    }
  ];
};

export const getArticles = (lang: Language): JournalArticle[] => {
    const isZh = lang === 'zh';
    return [
        {
            id: 1,
            title: isZh ? "生豆采购指南：水分与密度" : "Green Buying Guide: Moisture & Density",
            date: isZh ? "2025年5月12日" : "May 12, 2025",
            excerpt: isZh ? "对于烘焙师来说，理解生豆的物理属性是设计烘焙曲线的第一步。" : "For roasters, understanding physical attributes is step one.",
            image: "https://images.pexels.com/photos/2147450/pexels-photo-2147450.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            content: isZh ? "高海拔豆通常密度更高..." : "High altitude beans are usually denser..."
        },
        {
            id: 2,
            title: isZh ? "厌氧处理法的风味逻辑" : "Logic of Anaerobic Flavor",
            date: isZh ? "2025年4月28日" : "April 28, 2025",
            excerpt: isZh ? "为什么这种处理法能带来如此强烈的酒香和热带水果风味？" : "Why does this process bring such boozy notes?",
            image: "https://images.pexels.com/photos/2516025/pexels-photo-2516025.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            content: isZh ? "在缺氧环境中，微生物的代谢路径发生改变..." : "In oxygen-deprived environments..."
        }
    ];
};

export interface VideoEpisode {
  id: string;
  title: string;
  desc: string;
  cover: string;
  bvid: string; // Bilibili ID
  duration: string;
}

export const getVideos = (lang: Language): VideoEpisode[] => {
  const isZh = lang === 'zh';
  return [
    {
      id: 'v1',
      title: isZh ? '【红果科普】一杯好咖啡的诞生' : 'The Birth of a Good Cup',
      desc: isZh ? '从选豆、烘焙到萃取，全流程解析一杯精品咖啡的制作工艺。' : 'Full process analysis of specialty coffee.',
      cover: 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      bvid: 'BV1h4y5BTERN',
      duration: '12:30'
    },
    {
      id: 'v2',
      title: isZh ? '咖啡产区之旅：寻找风土' : 'Origin Trip: Finding Terroir',
      desc: isZh ? '跟随镜头走进咖啡庄园，探索海拔、土壤与气候如何影响咖啡风味。' : 'Exploring how altitude and soil affect flavor.',
      cover: 'https://images.pexels.com/photos/2132257/pexels-photo-2132257.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      bvid: 'BV1yLCzBoE8r',
      duration: '08:45'
    },
    {
      id: 'v3',
      title: isZh ? '家庭烘焙入门指南' : 'Home Roasting Guide',
      desc: isZh ? '手把手教你如何在家烘焙出专业级别的咖啡豆，掌握火力与风门。' : 'Master heat and airflow for home roasting.',
      cover: 'https://images.pexels.com/photos/1235706/pexels-photo-1235706.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      bvid: 'BV1YsChBUE9W',
      duration: '15:20'
    }
  ];
};
