import React, { useState, useRef, useEffect } from 'react';
import { Download, Copy, RefreshCw, Palette, Eye, Grid, List, ChevronDown, AlertTriangle, FileText, TrendingUp, MessageSquare, Image, Type, Zap } from 'lucide-react';

const WikiFXCoverGenerator = () => {
  const [formData, setFormData] = useState({
    title: '央行警告：该交易商涉嫌违规操作，投资者需谨慎选择',
    company: 'XM Global',
    tag: '监管警告'
  });
  
  const [selectedTemplate, setSelectedTemplate] = useState('text-warning-1');
  const [viewMode, setViewMode] = useState('grid');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const canvasRef = useRef(null);

  // 真正的多模版系统
  const templates = [
    // === 纯文字模版 ===
    
    // 监管警告系列
    {
      id: 'text-warning-1',
      name: '官方红头',
      category: 'regulatory',
      type: 'text',
      style: 'official-document',
      colors: { primary: '#dc2626', secondary: '#fbbf24', accent: '#ffffff', text: '#000000' }
    },
    {
      id: 'text-warning-2', 
      name: '紧急通告',
      category: 'regulatory',
      type: 'text',
      style: 'emergency-alert',
      colors: { primary: '#991b1b', secondary: '#fbbf24', accent: '#ffffff', text: '#ffffff' }
    },
    {
      id: 'text-warning-3',
      name: '黑名单公示', 
      category: 'regulatory',
      type: 'text',
      style: 'blacklist',
      colors: { primary: '#000000', secondary: '#ef4444', accent: '#ffffff', text: '#ffffff' }
    },
    {
      id: 'text-warning-4',
      name: '法律声明',
      category: 'regulatory', 
      type: 'text',
      style: 'legal-notice',
      colors: { primary: '#1e40af', secondary: '#fcd34d', accent: '#ffffff', text: '#ffffff' }
    },

    // 曝光投诉系列
    {
      id: 'text-exposure-1',
      name: '用户愤怒',
      category: 'exposure',
      type: 'text', 
      style: 'user-angry',
      colors: { primary: '#dc2626', secondary: '#f59e0b', accent: '#ffffff', text: '#ffffff' }
    },
    {
      id: 'text-exposure-2',
      name: '维权集结',
      category: 'exposure',
      type: 'text',
      style: 'rights-defense', 
      colors: { primary: '#b91c1c', secondary: '#fbbf24', accent: '#ffffff', text: '#ffffff' }
    },
    {
      id: 'text-exposure-3',
      name: '深度揭秘',
      category: 'exposure',
      type: 'text',
      style: 'deep-exposure',
      colors: { primary: '#7c2d12', secondary: '#f97316', accent: '#ffffff', text: '#ffffff' }
    },

    // 新闻资讯系列
    {
      id: 'text-news-1',
      name: 'Breaking News',
      category: 'news',
      type: 'text',
      style: 'breaking-news',
      colors: { primary: '#dc2626', secondary: '#ffffff', accent: '#000000', text: '#ffffff' }
    },
    {
      id: 'text-news-2', 
      name: '财经快报',
      category: 'news',
      type: 'text',
      style: 'financial-report',
      colors: { primary: '#1e40af', secondary: '#3b82f6', accent: '#ffffff', text: '#ffffff' }
    },
    {
      id: 'text-news-3',
      name: '独家报道', 
      category: 'news',
      type: 'text',
      style: 'exclusive-report',
      colors: { primary: '#7c3aed', secondary: '#a78bfa', accent: '#ffffff', text: '#ffffff' }
    },

    // 评论观点系列  
    {
      id: 'text-comment-1',
      name: '专家分析',
      category: 'comment',
      type: 'text',
      style: 'expert-analysis', 
      colors: { primary: '#374151', secondary: '#10b981', accent: '#ffffff', text: '#ffffff' }
    },
    {
      id: 'text-comment-2',
      name: '热点讨论',
      category: 'comment', 
      type: 'text',
      style: 'hot-discussion',
      colors: { primary: '#0f766e', secondary: '#06d6a0', accent: '#ffffff', text: '#ffffff' }
    },

    // === 图文结合模版 ===
    
    // 监管系列 - 图文版
    {
      id: 'image-regulatory-1',
      name: '法庭审判',
      category: 'regulatory',
      type: 'image',
      style: 'courthouse-scene',
      colors: { primary: '#1e40af', secondary: '#fcd34d', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['courthouse', 'gavel', 'scales']
    },
    {
      id: 'image-regulatory-2', 
      name: '警钟长鸣',
      category: 'regulatory',
      type: 'image',
      style: 'warning-bells',
      colors: { primary: '#dc2626', secondary: '#fbbf24', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['bell', 'warning-triangles', 'lightning']
    },
    {
      id: 'image-regulatory-3',
      name: '监管风暴',
      category: 'regulatory',
      type: 'image', 
      style: 'regulatory-storm',
      colors: { primary: '#7c2d12', secondary: '#f97316', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['storm-clouds', 'lightning', 'documents']
    },

    // 曝光系列 - 图文版
    {
      id: 'image-exposure-1',
      name: '愤怒咆哮',
      category: 'exposure',
      type: 'image',
      style: 'angry-crowd',
      colors: { primary: '#991b1b', secondary: '#f59e0b', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['crowd-silhouettes', 'megaphone', 'protest-signs']
    },
    {
      id: 'image-exposure-2',
      name: '黑幕揭露', 
      category: 'exposure',
      type: 'image',
      style: 'dark-secrets',
      colors: { primary: '#000000', secondary: '#ef4444', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['spotlight', 'shadows', 'documents']
    },
    {
      id: 'image-exposure-3',
      name: '维权战场',
      category: 'exposure',
      type: 'image',
      style: 'rights-battlefield', 
      colors: { primary: '#b91c1c', secondary: '#fbbf24', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['battle-flags', 'shields', 'swords']
    },

    // 新闻系列 - 图文版
    {
      id: 'image-news-1',
      name: '全球视野',
      category: 'news',
      type: 'image',
      style: 'global-perspective',
      colors: { primary: '#1e40af', secondary: '#3b82f6', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['world-map', 'network-lines', 'satellites']
    },
    {
      id: 'image-news-2',
      name: '市场震荡',
      category: 'news', 
      type: 'image',
      style: 'market-volatility',
      colors: { primary: '#dc2626', secondary: '#fbbf24', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['candlestick-charts', 'trend-arrows', 'volatility-waves']
    },
    {
      id: 'image-news-3',
      name: '科技前沿',
      category: 'news',
      type: 'image', 
      style: 'tech-frontier',
      colors: { primary: '#7c3aed', secondary: '#a78bfa', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['circuit-patterns', 'data-streams', 'ai-nodes']
    },

    // 评论系列 - 图文版
    {
      id: 'image-comment-1', 
      name: '思维碰撞',
      category: 'comment',
      type: 'image',
      style: 'mind-collision',
      colors: { primary: '#374151', secondary: '#10b981', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['brain-networks', 'idea-bulbs', 'thought-bubbles']
    },
    {
      id: 'image-comment-2',
      name: '观点交锋',
      category: 'comment',
      type: 'image',
      style: 'viewpoint-clash',
      colors: { primary: '#0f766e', secondary: '#06d6a0', accent: '#ffffff', text: '#ffffff' },
      bgElements: ['debate-podiums', 'speech-bubbles', 'argument-arrows']
    }
  ];

  const categories = {
    all: { name: '全部分类', icon: Grid, count: templates.length },
    regulatory: { name: '监管披露', icon: AlertTriangle, count: templates.filter(t => t.category === 'regulatory').length },
    exposure: { name: '用户曝光', icon: MessageSquare, count: templates.filter(t => t.category === 'exposure').length },
    news: { name: '新闻资讯', icon: FileText, count: templates.filter(t => t.category === 'news').length },
    comment: { name: '评论观点', icon: TrendingUp, count: templates.filter(t => t.category === 'comment').length }
  };

  const typeCategories = {
    all: { name: '全部类型', icon: Palette },
    text: { name: '纯文字', icon: Type },
    image: { name: '图文结合', icon: Image }
  };

  const filteredTemplates = templates.filter(t => {
    const categoryMatch = categoryFilter === 'all' || t.category === categoryFilter;
    const typeMatch = typeFilter === 'all' || t.type === typeFilter;
    return categoryMatch && typeMatch;
  });

  // 生成配图
  useEffect(() => {
    generateCover();
  }, [selectedTemplate, formData]);

  const generateCover = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const template = templates.find(t => t.id === selectedTemplate);
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (template.type === 'text') {
      drawTextTemplate(ctx, template);
    } else {
      drawImageTemplate(ctx, template);
    }
  };

  // === 纯文字模版渲染函数 ===
  
  const drawTextTemplate = (ctx, template) => {
    const { width, height } = ctx.canvas;
    
    switch(template.style) {
      case 'official-document':
        drawOfficialDocument(ctx, template, width, height);
        break;
      case 'emergency-alert':
        drawEmergencyAlert(ctx, template, width, height);
        break;
      case 'blacklist':
        drawBlacklist(ctx, template, width, height);
        break;
      case 'legal-notice':
        drawLegalNotice(ctx, template, width, height);
        break;
      case 'user-angry':
        drawUserAngry(ctx, template, width, height);
        break;
      case 'rights-defense':
        drawRightsDefense(ctx, template, width, height);
        break;
      case 'deep-exposure':
        drawDeepExposure(ctx, template, width, height);
        break;
      case 'breaking-news':
        drawBreakingNews(ctx, template, width, height);
        break;
      case 'financial-report':
        drawFinancialReport(ctx, template, width, height);
        break;
      case 'exclusive-report':
        drawExclusiveReport(ctx, template, width, height);
        break;
      case 'expert-analysis':
        drawExpertAnalysis(ctx, template, width, height);
        break;
      case 'hot-discussion':
        drawHotDiscussion(ctx, template, width, height);
        break;
      default:
        drawDefaultText(ctx, template, width, height);
    }
  };

  // === 图文结合模版渲染函数 ===
  
  const drawImageTemplate = (ctx, template) => {
    const { width, height } = ctx.canvas;
    
    switch(template.style) {
      case 'courthouse-scene':
        drawCourthouseScene(ctx, template, width, height);
        break;
      case 'warning-bells':
        drawWarningBells(ctx, template, width, height);
        break;
      case 'regulatory-storm':
        drawRegulatoryStorm(ctx, template, width, height);
        break;
      case 'angry-crowd':
        drawAngryCrowd(ctx, template, width, height);
        break;
      case 'dark-secrets':
        drawDarkSecrets(ctx, template, width, height);
        break;
      case 'rights-battlefield':
        drawRightsBattlefield(ctx, template, width, height);
        break;
      case 'global-perspective':
        drawGlobalPerspective(ctx, template, width, height);
        break;
      case 'market-volatility':
        drawMarketVolatility(ctx, template, width, height);
        break;
      case 'tech-frontier':
        drawTechFrontier(ctx, template, width, height);
        break;
      case 'mind-collision':
        drawMindCollision(ctx, template, width, height);
        break;
      case 'viewpoint-clash':
        drawViewpointClash(ctx, template, width, height);
        break;
      default:
        drawDefaultImage(ctx, template, width, height);
    }
  };

  // === 纯文字模版具体实现 ===

  const drawOfficialDocument = (ctx, template, width, height) => {
    // 白色背景
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // 顶部红条
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, 12);
    
    // 国徽装饰
    ctx.fillStyle = template.colors.secondary;
    ctx.beginPath();
    ctx.arc(width/2, 40, 20, 0, Math.PI * 2);
    ctx.fill();
    
    // 标签框
    if (formData.tag) {
      ctx.strokeStyle = template.colors.primary;
      ctx.lineWidth = 2;
      ctx.strokeRect(50, 70, width-100, 30);
      
      ctx.fillStyle = template.colors.primary;
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(formData.tag, width/2, 90);
    }
    
    // 标题
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 22px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 140, width-40, 28);
    
    // 企业
    if (formData.company) {
      ctx.fillStyle = '#666666';
      ctx.font = '12px Arial';
      ctx.fillText(`涉及企业：${formData.company}`, width/2, height-60);
    }
    
    // 红印章
    ctx.save();
    ctx.translate(width-60, height-80);
    ctx.rotate(-0.2);
    ctx.strokeStyle = template.colors.primary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = template.colors.primary;
    ctx.font = 'bold 10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('官方', 0, 0);
    ctx.restore();
  };

  const drawEmergencyAlert = (ctx, template, width, height) => {
    // 渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 闪烁边框
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, width-6, height-6);
    
    // 紧急图标
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('⚠️', width/2, 60);
    
    // 标签
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.fillRect(0, 80, width, 40);
      
      ctx.fillStyle = template.colors.primary;
      ctx.font = 'bold 16px Arial';
      ctx.fillText(formData.tag, width/2, 105);
    }
    
    // 标题
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 160, width-30, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.font = '14px Arial';
      ctx.fillText(`涉及：${formData.company}`, width/2, height-30);
    }
  };

  const drawBlacklist = (ctx, template, width, height) => {
    // 黑色背景
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    
    // 红色X标记
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(50, 50);
    ctx.lineTo(width-50, 100);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(width-50, 50);
    ctx.lineTo(50, 100);
    ctx.stroke();
    
    // 黑名单印章
    ctx.save();
    ctx.translate(width/2, 80);
    ctx.rotate(-0.3);
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 4;
    ctx.strokeRect(-50, -20, 100, 40);
    ctx.fillStyle = template.colors.secondary;
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('黑名单', 0, 5);
    ctx.restore();
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`[${formData.tag}]`, width/2, 130);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 22px Arial';
    wrapText(ctx, formData.title, width/2, 170, width-40, 28);
    
    if (formData.company) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.fillText(`涉及企业：${formData.company}`, width/2, height-50);
    }
  };

  const drawLegalNotice = (ctx, template, width, height) => {
    // 深蓝背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 天平图标
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 4;
    // 天平底座
    ctx.beginPath();
    ctx.moveTo(width/2, 100);
    ctx.lineTo(width/2, 50);
    ctx.stroke();
    // 天平横梁
    ctx.beginPath();
    ctx.moveTo(width/2-40, 100);
    ctx.lineTo(width/2+40, 100);
    ctx.stroke();
    // 天平两端
    ['left', 'right'].forEach((side, i) => {
      const x = width/2 + (i === 0 ? -40 : 40);
      ctx.beginPath();
      ctx.moveTo(x, 100);
      ctx.lineTo(x, 80);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, 70, 15, 0, Math.PI * 2);
      ctx.stroke();
    });
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`◆ ${formData.tag} ◆`, width/2, 140);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 180, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(252, 211, 77, 0.8)';
      ctx.font = '12px Arial';
      ctx.fillText(`法律通知对象：${formData.company}`, width/2, height-40);
    }
  };

  const drawUserAngry = (ctx, template, width, height) => {
    // 愤怒渐变背景
    const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 愤怒表情
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '50px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('😡', width/2, 70);
    
    // 对话气泡
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.arc(width/2, 120, 60, 0, Math.PI * 2);
    ctx.fill();
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(formData.tag, width/2, 100);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 170, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 14px Arial';
      ctx.fillText(`投诉对象：${formData.company}`, width/2, height-40);
    }
  };

  const drawRightsDefense = (ctx, template, width, height) => {
    // 橙红渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#7c2d12');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 举拳图标
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '45px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('✊', width/2, 70);
    
    // 进度条装饰
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(50, 90, width-100, 20);
    ctx.fillStyle = template.colors.secondary;
    ctx.fillRect(50, 90, (width-100) * 0.7, 20);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.text;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(formData.tag, width/2, 135);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 175, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = 'bold 14px Arial';
      ctx.fillText(`维权对象：${formData.company}`, width/2, height-40);
    }
  };

  const drawDeepExposure = (ctx, template, width, height) => {
    // 深棕色背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#451a03');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 撕开效果
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(50, 50);
    ctx.lineTo(70, 45);
    ctx.lineTo(90, 55);
    ctx.lineTo(110, 48);
    ctx.lineTo(130, 52);
    ctx.lineTo(150, 47);
    ctx.lineTo(170, 53);
    ctx.lineTo(190, 49);
    ctx.lineTo(210, 54);
    ctx.lineTo(230, 48);
    ctx.lineTo(250, 52);
    ctx.stroke();
    
    // 面具图标
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '50px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🎭', width/2, 100);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`【${formData.tag}】`, width/2, 130);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 170, width-40, 30);
    
    // 揭秘标记
    ctx.fillStyle = template.colors.secondary;
    ctx.font = 'bold 16px Arial';
    ctx.fillText('深度揭秘', width/2, height-60);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.font = '14px Arial';
      ctx.fillText(`揭露对象：${formData.company}`, width/2, height-30);
    }
  };

  const drawFinancialReport = (ctx, template, width, height) => {
    // 专业蓝色背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 简化图表
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
    ctx.lineWidth = 2;
    
    // 折线图
    ctx.beginPath();
    ctx.moveTo(30, height*0.7);
    ctx.lineTo(60, height*0.6);
    ctx.lineTo(90, height*0.65);
    ctx.lineTo(120, height*0.55);
    ctx.lineTo(150, height*0.5);
    ctx.lineTo(180, height*0.45);
    ctx.lineTo(210, height*0.4);
    ctx.lineTo(240, height*0.35);
    ctx.lineTo(270, height*0.3);
    ctx.stroke();
    
    // 数据点
    ctx.fillStyle = template.colors.secondary;
    [30, 60, 90, 120, 150, 180, 210, 240, 270].forEach((x, i) => {
      const y = height * (0.7 - i * 0.05);
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`📊 ${formData.tag} 📊`, width/2, 60);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 100, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(59, 130, 246, 0.8)';
      ctx.font = '14px Arial';
      ctx.fillText(`数据来源：${formData.company}`, width/2, height-30);
    }
  };

  const drawExclusiveReport = (ctx, template, width, height) => {
    // 紫色渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#581c87');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 独家标记
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🔒', width/2, 70);
    
    // 装饰线
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(50, 85);
    ctx.lineTo(250, 85);
    ctx.stroke();
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`◆ ${formData.tag} ◆`, width/2, 110);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 150, width-40, 30);
    
    // 独家标识
    ctx.fillStyle = template.colors.secondary;
    ctx.font = 'bold 18px Arial';
    ctx.fillText('EXCLUSIVE', width/2, height-60);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(167, 139, 250, 0.8)';
      ctx.font = '14px Arial';
      ctx.fillText(`独家报道：${formData.company}`, width/2, height-30);
    }
  };

  const drawExpertAnalysis = (ctx, template, width, height) => {
    // 深灰色专业背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#1f2937');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 专家图标
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '50px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('👨‍💼', width/2, 70);
    
    // 引号装饰
    ctx.fillStyle = 'rgba(16, 185, 129, 0.3)';
    ctx.font = '60px Arial';
    ctx.fillText('"', 50, 120);
    ctx.fillText('"', 250, 200);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`💡 ${formData.tag} 💡`, width/2, 100);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 22px Arial';
    wrapText(ctx, formData.title, width/2, 140, width-60, 28);
    
    // 专家标识
    ctx.fillStyle = template.colors.secondary;
    ctx.font = 'italic 14px Arial';
    ctx.fillText('专家观点', width/2, height-50);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.8)';
      ctx.font = '12px Arial';
      ctx.fillText(`分析对象：${formData.company}`, width/2, height-30);
    }
  };

  const drawHotDiscussion = (ctx, template, width, height) => {
    // 青色背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#0f766e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 对话气泡
    const bubbles = [
      {x: 80, y: 60, size: 20},
      {x: 150, y: 80, size: 25},
      {x: 220, y: 65, size: 18}
    ];
    
    bubbles.forEach(bubble => {
      ctx.fillStyle = 'rgba(6, 214, 160, 0.3)';
      ctx.beginPath();
      ctx.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2);
      ctx.fill();
      
      // 气泡尾巴
      ctx.beginPath();
      ctx.moveTo(bubble.x - bubble.size*0.6, bubble.y + bubble.size*0.6);
      ctx.lineTo(bubble.x - bubble.size*0.9, bubble.y + bubble.size*0.9);
      ctx.lineTo(bubble.x - bubble.size*0.3, bubble.y + bubble.size*0.8);
      ctx.fill();
    });
    
    // 热度图标
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🔥', width/2, 120);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🗣️ ${formData.tag} 🗣️`, width/2, 145);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 185, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(6, 214, 160, 0.9)';
      ctx.font = '14px Arial';
      ctx.fillText(`讨论话题：${formData.company}`, width/2, height-30);
    }
  };

  const drawBreakingNews = (ctx, template, width, height) => {
    // 白色背景
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // 红色顶条
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, 8);
    
    // BREAKING NEWS横幅
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 40, width, 35);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('BREAKING NEWS', width/2, 62);
    
    // LIVE标记
    ctx.fillStyle = template.colors.primary;
    ctx.beginPath();
    ctx.arc(40, 90, 6, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('LIVE', 55, 95);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.primary;
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`【${formData.tag}】`, width/2, 115);
    }
    
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 160, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = '#666666';
      ctx.font = '12px Arial';
      ctx.fillText(`相关企业：${formData.company}`, width/2, height-40);
    }
  };

  // === 图文结合模版具体实现 ===

  const drawCourthouseScene = (ctx, template, width, height) => {
    // 深蓝背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制法庭建筑
    // 建筑主体
    ctx.fillStyle = 'rgba(252, 211, 77, 0.3)';
    ctx.fillRect(50, height*0.4, width-100, height*0.4);
    
    // 柱子
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    for(let i = 0; i < 5; i++) {
      const x = 70 + i * 32;
      ctx.fillRect(x, height*0.4, 16, height*0.4);
    }
    
    // 三角形屋顶
    ctx.fillStyle = 'rgba(252, 211, 77, 0.4)';
    ctx.beginPath();
    ctx.moveTo(40, height*0.4);
    ctx.lineTo(width/2, height*0.25);
    ctx.lineTo(width-40, height*0.4);
    ctx.closePath();
    ctx.fill();
    
    // 天平图标
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(width/2, height*0.15, 25, 0, Math.PI * 2);
    ctx.stroke();
    
    // 内容区域遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height);
    overlay.addColorStop(0, 'rgba(30, 64, 175, 0.8)');
    overlay.addColorStop(1, 'rgba(30, 64, 175, 0.9)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height);
    
    // 文字内容
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`◆ ${formData.tag} ◆`, width/2, 80);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 26px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 130, width-40, 32);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(252, 211, 77, 0.9)';
      ctx.font = '14px Arial';
      ctx.fillText(`法律案件涉及：${formData.company}`, width/2, height-30);
    }
  };

  const drawWarningBells = (ctx, template, width, height) => {
    // 暗红渐变背景
    const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制多个警钟
    ctx.fillStyle = 'rgba(251, 191, 36, 0.3)';
    const bellPositions = [
      {x: width*0.3, y: 60, size: 25},
      {x: width*0.7, y: 45, size: 20},
      {x: width*0.5, y: 30, size: 30},
    ];
    
    bellPositions.forEach(bell => {
      // 钟身
      ctx.beginPath();
      ctx.arc(bell.x, bell.y, bell.size, 0, Math.PI * 2);
      ctx.fill();
      
      // 钟顶
      ctx.fillRect(bell.x - bell.size*0.3, bell.y - bell.size*1.2, bell.size*0.6, bell.size*0.4);
      
      // 钟摆
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bell.x, bell.y);
      ctx.lineTo(bell.x + bell.size*0.4, bell.y + bell.size*0.8);
      ctx.stroke();
    });
    
    // 闪电效果
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, 100);
    ctx.lineTo(50, 130);
    ctx.lineTo(40, 160);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(width-30, 110);
    ctx.lineTo(width-50, 140);
    ctx.lineTo(width-40, 170);
    ctx.stroke();
    
    // 文字内容
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.fillRect(0, 120, width, 40);
      
      ctx.fillStyle = template.colors.primary;
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(formData.tag, width/2, 145);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 190, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = '14px Arial';
      ctx.fillText(`警告对象：${formData.company}`, width/2, height-30);
    }
  };

  const drawMarketVolatility = (ctx, template, width, height) => {
    // 深蓝背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制K线图
    const candleData = Array.from({length: 12}, () => ({
      open: 50 + Math.random() * 40,
      close: 50 + Math.random() * 40,
      high: 90 + Math.random() * 10,
      low: 10 + Math.random() * 40,
      bullish: Math.random() > 0.5
    }));
    
    candleData.forEach((candle, i) => {
      const x = 25 + i * 20;
      const baseY = height * 0.7;
      
      // 影线
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, baseY - candle.high);
      ctx.lineTo(x, baseY - candle.low);
      ctx.stroke();
      
      // 实体
      ctx.fillStyle = candle.bullish ? 'rgba(34, 197, 94, 0.7)' : 'rgba(239, 68, 68, 0.7)';
      const bodyHeight = Math.abs(candle.close - candle.open);
      const bodyTop = baseY - Math.max(candle.open, candle.close);
      ctx.fillRect(x-4, bodyTop, 8, bodyHeight);
    });
    
    // 趋势箭头
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    
    // 向上箭头
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
    ctx.beginPath();
    ctx.moveTo(30, height*0.3);
    ctx.lineTo(60, height*0.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(50, height*0.2);
    ctx.lineTo(60, height*0.15);
    ctx.lineTo(70, height*0.2);
    ctx.stroke();
    
    // 向下箭头  
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
    ctx.beginPath();
    ctx.moveTo(width-30, height*0.15);
    ctx.lineTo(width-60, height*0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(width-50, height*0.25);
    ctx.lineTo(width-60, height*0.3);
    ctx.lineTo(width-70, height*0.25);
    ctx.stroke();
    
    // 波动线
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, height*0.4);
    for(let x = 0; x < width; x += 10) {
      ctx.lineTo(x, height*0.4 + Math.sin(x * 0.1) * 15);
    }
    ctx.stroke();
    
    // 内容覆盖
    const overlay = ctx.createLinearGradient(0, 0, 0, height);
    overlay.addColorStop(0, 'rgba(30, 64, 175, 0.7)');
    overlay.addColorStop(1, 'rgba(30, 64, 175, 0.8)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.4);
    
    // 文字内容
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`📊 ${formData.tag} 📊`, width/2, 50);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 90, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.9)';
      ctx.font = '12px Arial';
      ctx.fillText(`市场主体：${formData.company}`, width/2, height-20);
    }
  };

  const drawTechFrontier = (ctx, template, width, height) => {
    // 紫色科技背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制电路图案
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.3)';
    ctx.lineWidth = 2;
    
    // 网格线
    for(let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for(let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // 电路节点
    ctx.fillStyle = 'rgba(167, 139, 250, 0.6)';
    const nodes = [
      {x: 60, y: 80}, {x: 150, y: 60}, {x: 240, y: 90},
      {x: 90, y: 150}, {x: 180, y: 140}, {x: 210, y: 170},
      {x: 120, y: 220}, {x: 200, y: 200}, {x: 160, y: 250}
    ];
    
    nodes.forEach(node => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // 连接线
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.4)';
    ctx.lineWidth = 2;
    for(let i = 0; i < nodes.length - 1; i++) {
      ctx.beginPath();
      ctx.moveTo(nodes[i].x, nodes[i].y);
      ctx.lineTo(nodes[i+1].x, nodes[i+1].y);
      ctx.stroke();
    }
    
    // AI节点（发光效果）
    ctx.save();
    ctx.shadowColor = template.colors.secondary;
    ctx.shadowBlur = 20;
    ctx.fillStyle = template.colors.secondary;
    ctx.beginPath();
    ctx.arc(width/2, height*0.3, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    
    // 数据流
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.8)';
    ctx.lineWidth = 1;
    for(let i = 0; i < 20; i++) {
      const x = Math.random() * width;
      const y = height*0.6 + Math.random() * height*0.4;
      const len = 20 + Math.random() * 40;
      
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y);
      ctx.stroke();
    }
    
    // 内容遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height*0.5);
    overlay.addColorStop(0, 'rgba(124, 58, 237, 0.8)');
    overlay.addColorStop(1, 'rgba(124, 58, 237, 0.4)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.5);
    
    // 文字内容
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🚀 ${formData.tag} 🚀`, width/2, 50);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    wrapText(ctx, formData.title, width/2, 90, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(167, 139, 250, 0.9)';
      ctx.font = '12px Arial';
      ctx.fillText(`科技企业：${formData.company}`, width/2, height-20);
    }
  };

  const drawRegulatoryStorm = (ctx, template, width, height) => {
    // 暗棕色风暴背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制风暴云层
    ctx.fillStyle = 'rgba(249, 115, 22, 0.2)';
    for(let i = 0; i < 8; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height * 0.4;
      const radius = 30 + Math.random() * 40;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // 闪电效果
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    
    // 多道闪电
    const lightnings = [
      [{x: 80, y: 50}, {x: 70, y: 100}, {x: 90, y: 150}, {x: 75, y: 200}],
      [{x: 150, y: 40}, {x: 145, y: 90}, {x: 160, y: 140}, {x: 150, y: 190}],
      [{x: 220, y: 60}, {x: 210, y: 110}, {x: 225, y: 160}, {x: 215, y: 210}]
    ];
    
    lightnings.forEach(lightning => {
      ctx.beginPath();
      ctx.moveTo(lightning[0].x, lightning[0].y);
      for(let i = 1; i < lightning.length; i++) {
        ctx.lineTo(lightning[i].x, lightning[i].y);
      }
      ctx.stroke();
    });
    
    // 文件飞散效果
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    for(let i = 0; i < 10; i++) {
      const x = Math.random() * width;
      const y = height * 0.6 + Math.random() * height * 0.4;
      ctx.fillRect(x, y, 8, 12);
    }
    
    // 遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height);
    overlay.addColorStop(0, 'rgba(124, 45, 18, 0.7)');
    overlay.addColorStop(1, 'rgba(124, 45, 18, 0.9)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`⚡ ${formData.tag} ⚡`, width/2, 80);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 26px Arial';
    wrapText(ctx, formData.title, width/2, 130, width-40, 32);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(249, 115, 22, 0.9)';
      ctx.font = '14px Arial';
      ctx.fillText(`风暴中心：${formData.company}`, width/2, height-30);
    }
  };

  const drawAngryCrowd = (ctx, template, width, height) => {
    // 愤怒的红色背景
    const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制人群剪影
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    const crowds = [
      {x: 50, y: height-80, w: 20, h: 60},
      {x: 80, y: height-90, w: 25, h: 70},
      {x: 120, y: height-75, w: 22, h: 55},
      {x: 150, y: height-95, w: 28, h: 75},
      {x: 190, y: height-80, w: 24, h: 60},
      {x: 225, y: height-85, w: 26, h: 65},
      {x: 260, y: height-90, w: 23, h: 70}
    ];
    
    crowds.forEach(person => {
      // 身体
      ctx.fillRect(person.x, person.y, person.w, person.h);
      // 头部
      ctx.beginPath();
      ctx.arc(person.x + person.w/2, person.y, person.w/3, 0, Math.PI * 2);
      ctx.fill();
      
      // 举起的手臂
      if(Math.random() > 0.5) {
        ctx.fillRect(person.x - 8, person.y + 10, 12, 25);
      }
      if(Math.random() > 0.5) {
        ctx.fillRect(person.x + person.w, person.y + 10, 12, 25);
      }
    });
    
    // 扩音器
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '35px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('📢', width/2, 70);
    
    // 抗议标语
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2;
    for(let i = 0; i < 5; i++) {
      const x = 60 + i * 45;
      const y = height - 120 + Math.random() * 20;
      ctx.strokeRect(x, y, 30, 20);
    }
    
    // 内容遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height*0.6);
    overlay.addColorStop(0, 'rgba(153, 27, 27, 0.8)');
    overlay.addColorStop(1, 'rgba(153, 27, 27, 0.4)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.6);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`✊ ${formData.tag} ✊`, width/2, 100);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 140, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.9)';
      ctx.font = '14px Arial';
      ctx.fillText(`抗议对象：${formData.company}`, width/2, height-20);
    }
  };

  const drawDarkSecrets = (ctx, template, width, height) => {
    // 纯黑背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 聚光灯效果
    const spotlight = ctx.createRadialGradient(width/2, height*0.3, 0, width/2, height*0.3, 100);
    spotlight.addColorStop(0, 'rgba(255,255,255,0.3)');
    spotlight.addColorStop(0.5, 'rgba(255,255,255,0.1)');
    spotlight.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spotlight;
    ctx.fillRect(0, 0, width, height);
    
    // 阴影轮廓
    ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
    for(let i = 0; i < 6; i++) {
      const x = Math.random() * width;
      const y = height * 0.6 + Math.random() * height * 0.4;
      const w = 20 + Math.random() * 30;
      const h = 40 + Math.random() * 60;
      ctx.fillRect(x, y, w, h);
    }
    
    // 文件散落
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    for(let i = 0; i < 12; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const angle = Math.random() * Math.PI * 2;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillRect(-6, -8, 12, 16);
      ctx.restore();
    }
    
    // 神秘图标
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '45px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🕵️', width/2, 80);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🔍 ${formData.tag} 🔍`, width/2, 110);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 26px Arial';
    wrapText(ctx, formData.title, width/2, 160, width-40, 32);
    
    if (formData.company) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = '14px Arial';
      ctx.fillText(`调查目标：${formData.company}`, width/2, height-30);
    }
  };

  const drawRightsBattlefield = (ctx, template, width, height) => {
    // 战场背景
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, template.colors.primary);
    gradient.addColorStop(1, '#7c2d12');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // 战旗
    ctx.fillStyle = template.colors.secondary;
    const flags = [
      {x: 60, y: 60}, {x: 150, y: 45}, {x: 240, y: 70}
    ];
    
    flags.forEach(flag => {
      // 旗杆
      ctx.fillRect(flag.x, flag.y, 3, 80);
      // 旗帜
      ctx.fillRect(flag.x + 3, flag.y, 25, 15);
      // 三角形效果
      ctx.beginPath();
      ctx.moveTo(flag.x + 28, flag.y);
      ctx.lineTo(flag.x + 35, flag.y + 7);
      ctx.lineTo(flag.x + 28, flag.y + 15);
      ctx.fill();
    });
    
    // 盾牌图标
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.lineWidth = 4;
    for(let i = 0; i < 3; i++) {
      const x = 80 + i * 70;
      const y = height * 0.6;
      
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 15, y + 10);
      ctx.lineTo(x - 15, y + 30);
      ctx.lineTo(x, y + 40);
      ctx.lineTo(x + 15, y + 30);
      ctx.lineTo(x + 15, y + 10);
      ctx.closePath();
      ctx.stroke();
    }
    
    // 剑的交叉
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width/2 - 20, height*0.4);
    ctx.lineTo(width/2 + 20, height*0.4 + 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(width/2 + 20, height*0.4);
    ctx.lineTo(width/2 - 20, height*0.4 + 40);
    ctx.stroke();
    
    // 内容遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height*0.5);
    overlay.addColorStop(0, 'rgba(185, 28, 28, 0.8)');
    overlay.addColorStop(1, 'rgba(185, 28, 28, 0.4)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.5);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`⚔️ ${formData.tag} ⚔️`, width/2, 50);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 26px Arial';
    wrapText(ctx, formData.title, width/2, 90, width-40, 32);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.9)';
      ctx.font = '14px Arial';
      ctx.fillText(`战斗目标：${formData.company}`, width/2, height-20);
    }
  };

  const drawGlobalPerspective = (ctx, template, width, height) => {
    // 深蓝背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制世界地图轮廓
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)';
    ctx.lineWidth = 2;
    
    // 简化的大陆轮廓
    ctx.beginPath();
    // 北美洲
    ctx.moveTo(60, 120);
    ctx.lineTo(80, 100);
    ctx.lineTo(120, 110);
    ctx.lineTo(110, 150);
    ctx.lineTo(70, 160);
    ctx.closePath();
    ctx.stroke();
    
    // 欧洲
    ctx.beginPath();
    ctx.moveTo(140, 100);
    ctx.lineTo(160, 95);
    ctx.lineTo(170, 120);
    ctx.lineTo(150, 130);
    ctx.closePath();
    ctx.stroke();
    
    // 亚洲
    ctx.beginPath();
    ctx.moveTo(180, 90);
    ctx.lineTo(240, 95);
    ctx.lineTo(250, 140);
    ctx.lineTo(190, 145);
    ctx.closePath();
    ctx.stroke();
    
    // 网络连接线
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
    ctx.lineWidth = 1;
    const connections = [
      [{x: 90, y: 130}, {x: 155, y: 110}],
      [{x: 155, y: 110}, {x: 215, y: 115}],
      [{x: 90, y: 130}, {x: 215, y: 115}],
      [{x: 155, y: 110}, {x: 150, y: 200}]
    ];
    
    connections.forEach(line => {
      ctx.beginPath();
      ctx.moveTo(line[0].x, line[0].y);
      ctx.lineTo(line[1].x, line[1].y);
      ctx.stroke();
    });
    
    // 卫星图标
    ctx.fillStyle = template.colors.secondary;
    [
      {x: 70, y: 80}, {x: 180, y: 70}, {x: 230, y: 200}
    ].forEach(sat => {
      ctx.beginPath();
      ctx.arc(sat.x, sat.y, 4, 0, Math.PI * 2);
      ctx.fill();
      
      // 信号波纹
      for(let r = 8; r < 20; r += 4) {
        ctx.strokeStyle = `rgba(59, 130, 246, ${0.8 - r*0.03})`;
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    
    // 内容遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height*0.4);
    overlay.addColorStop(0, 'rgba(30, 64, 175, 0.8)');
    overlay.addColorStop(1, 'rgba(30, 64, 175, 0.4)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.4);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🌍 ${formData.tag} 🌍`, width/2, 50);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 26px Arial';
    wrapText(ctx, formData.title, width/2, 90, width-40, 32);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(59, 130, 246, 0.9)';
      ctx.font = '12px Arial';
      ctx.fillText(`全球影响：${formData.company}`, width/2, height-20);
    }
  };

  const drawMindCollision = (ctx, template, width, height) => {
    // 灰色背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 绘制大脑网络
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.3)';
    ctx.lineWidth = 2;
    
    // 神经网络节点
    const neurons = [
      {x: 70, y: 80}, {x: 150, y: 60}, {x: 230, y: 90},
      {x: 90, y: 130}, {x: 180, y: 110}, {x: 210, y: 150},
      {x: 120, y: 180}, {x: 200, y: 190}, {x: 160, y: 220}
    ];
    
    // 连接线
    neurons.forEach((neuron, i) => {
      neurons.forEach((otherNeuron, j) => {
        if(i !== j && Math.random() > 0.7) {
          const distance = Math.sqrt(
            Math.pow(neuron.x - otherNeuron.x, 2) + 
            Math.pow(neuron.y - otherNeuron.y, 2)
          );
          if(distance < 80) {
            ctx.beginPath();
            ctx.moveTo(neuron.x, neuron.y);
            ctx.lineTo(otherNeuron.x, otherNeuron.y);
            ctx.stroke();
          }
        }
      });
    });
    
    // 神经元节点
    ctx.fillStyle = template.colors.secondary;
    neurons.forEach(neuron => {
      ctx.beginPath();
      ctx.arc(neuron.x, neuron.y, 6, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // 想法灯泡
    ctx.fillStyle = template.colors.secondary;
    ctx.font = '35px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('💡', width/2, height*0.35);
    
    // 思维气泡
    const bubbles = [
      {x: 80, y: 250}, {x: 220, y: 270}, {x: 150, y: 290}
    ];
    
    ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
    bubbles.forEach(bubble => {
      ctx.beginPath();
      ctx.arc(bubble.x, bubble.y, 15, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(bubble.x - 8, bubble.y + 12, 8, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(bubble.x - 12, bubble.y + 20, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // 内容遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height*0.5);
    overlay.addColorStop(0, 'rgba(55, 65, 81, 0.8)');
    overlay.addColorStop(1, 'rgba(55, 65, 81, 0.4)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.5);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🧠 ${formData.tag} 🧠`, width/2, 50);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 90, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
      ctx.font = '12px Arial';
      ctx.fillText(`思考对象：${formData.company}`, width/2, height-20);
    }
  };

  const drawViewpointClash = (ctx, template, width, height) => {
    // 青色背景
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    // 辩论台
    ctx.fillStyle = 'rgba(6, 214, 160, 0.3)';
    ctx.fillRect(50, height*0.7, 80, 30);
    ctx.fillRect(170, height*0.7, 80, 30);
    
    // 讲台支撑
    ctx.fillRect(85, height*0.7 + 30, 10, 40);
    ctx.fillRect(205, height*0.7 + 30, 10, 40);
    
    // 演讲者剪影
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    // 左侧演讲者
    ctx.fillRect(75, height*0.55, 30, 60);
    ctx.beginPath();
    ctx.arc(90, height*0.52, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // 右侧演讲者
    ctx.fillRect(195, height*0.55, 30, 60);
    ctx.beginPath();
    ctx.arc(210, height*0.52, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // 对话气泡
    ctx.fillStyle = 'rgba(6, 214, 160, 0.4)';
    // 左边气泡
    ctx.beginPath();
    ctx.arc(60, height*0.4, 25, 0, Math.PI * 2);
    ctx.fill();
    
    // 右边气泡
    ctx.beginPath();
    ctx.arc(240, height*0.4, 25, 0, Math.PI * 2);
    ctx.fill();
    
    // 争论箭头
    ctx.strokeStyle = template.colors.secondary;
    ctx.lineWidth = 4;
    // 左向右
    ctx.beginPath();
    ctx.moveTo(100, height*0.6);
    ctx.lineTo(150, height*0.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(140, height*0.6 - 8);
    ctx.lineTo(150, height*0.6);
    ctx.lineTo(140, height*0.6 + 8);
    ctx.stroke();
    
    // 右向左
    ctx.beginPath();
    ctx.moveTo(200, height*0.65);
    ctx.lineTo(150, height*0.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(160, height*0.65 - 8);
    ctx.lineTo(150, height*0.65);
    ctx.lineTo(160, height*0.65 + 8);
    ctx.stroke();
    
    // 内容遮罩
    const overlay = ctx.createLinearGradient(0, 0, 0, height*0.5);
    overlay.addColorStop(0, 'rgba(15, 118, 110, 0.8)');
    overlay.addColorStop(1, 'rgba(15, 118, 110, 0.4)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, width, height*0.5);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`🤝 ${formData.tag} 🤝`, width/2, 50);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 90, width-40, 30);
    
    if (formData.company) {
      ctx.fillStyle = 'rgba(6, 214, 160, 0.9)';
      ctx.font = '12px Arial';
      ctx.fillText(`讨论焦点：${formData.company}`, width/2, height-20);
    }
  };

  // 默认模版
  const drawDefaultText = (ctx, template, width, height) => {
    ctx.fillStyle = template.colors.primary;
    ctx.fillRect(0, 0, width, height);
    
    if (formData.tag) {
      ctx.fillStyle = template.colors.secondary;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(formData.tag, width/2, 80);
    }
    
    ctx.fillStyle = template.colors.text;
    ctx.font = 'bold 24px Arial';
    wrapText(ctx, formData.title, width/2, 140, width-40, 30);
    
    if (formData.company) {
      ctx.font = '14px Arial';
      ctx.fillText(`相关企业：${formData.company}`, width/2, height-40);
    }
  };

  const drawDefaultImage = (ctx, template, width, height) => {
    drawDefaultText(ctx, template, width, height);
  };

  // 工具函数
  const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
    if (!text) return;
    
    const words = text.split('');
    let line = '';
    let currentY = y;
    
    for(let n = 0; n < words.length; n++) {
      const testLine = line + words[n];
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n];
        currentY += lineHeight;
        
        if (currentY > y + lineHeight * 6) break; // 限制行数
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
  };

  // 事件处理函数
  const handleDownload = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `wikifx-cover-${selectedTemplate}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const handleCopy = async () => {
    const canvas = canvasRef.current;
    try {
      canvas.toBlob(async (blob) => {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        alert('图片已复制到剪贴板！');
      });
    } catch (err) {
      alert('复制失败，请使用下载功能');
    }
  };

  const handleRandomTemplate = () => {
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    setSelectedTemplate(randomTemplate.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                WikiFX 智能配图生成器
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                专业的交易商资讯配图工具 • {templates.length} 款精美模版 • 3:4 比例输出
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
                {templates.filter(t => t.type === 'text').length} 纯文字
              </div>
              <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
                {templates.filter(t => t.type === 'image').length} 图文结合
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          
          {/* 左侧控制面板 */}
          <div className="col-span-12 lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Palette className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">内容编辑</h2>
                <div className="ml-auto">
                  <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full">
                    AI生成
                  </span>
                </div>
              </div>

              {/* 标题输入 */}
              <div className="mb-6">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <FileText className="w-4 h-4 mr-2 text-blue-500" />
                  标题内容
                  <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded-full font-medium">必填</span>
                </label>
                <textarea
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all"
                  rows="4"
                  placeholder="输入监管通知、用户投诉、新闻标题等内容..."
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">
                    {formData.title.length}/200 字符
                  </span>
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                    <Zap className="w-3 h-3 inline mr-1" />
                    AI优化
                  </button>
                </div>
              </div>

              {/* 企业名称 */}
              <div className="mb-6">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                  相关企业
                  <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">可选</span>
                </label>
                <input
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="输入交易商名称..."
                />
                
                {/* 快速选择 */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {['XM Global', 'FXTM', 'Exness', 'IC Markets', 'Pepperstone', 'eToro'].map(company => (
                    <button
                      key={company}
                      onClick={() => setFormData({...formData, company})}
                      className="px-3 py-1.5 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 text-xs rounded-lg transition-colors border border-gray-200 hover:border-blue-200"
                    >
                      {company}
                    </button>
                  ))}
                </div>
              </div>

              {/* 标签设置 */}
              <div className="mb-8">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <MessageSquare className="w-4 h-4 mr-2 text-purple-500" />
                  内容标签
                  <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">可选</span>
                </label>
                <input
                  value={formData.tag}
                  onChange={(e) => setFormData({...formData, tag: e.target.value})}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="输入标签类型..."
                />
                
                {/* 分类标签 */}
                <div className="mt-3 space-y-2">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">监管披露</p>
                    <div className="flex flex-wrap gap-1">
                      {['监管警告', '官方通知', '风险提示', '黑名单'].map(tag => (
                        <button
                          key={tag}
                          onClick={() => setFormData({...formData, tag})}
                          className="px-2 py-1 bg-gradient-to-r from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100 text-red-700 text-xs rounded-md transition-colors font-medium border border-red-200"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">用户曝光</p>
                    <div className="flex flex-wrap gap-1">
                      {['用户投诉', '维权曝光', '深度揭秘'].map(tag => (
                        <button
                          key={tag}
                          onClick={() => setFormData({...formData, tag})}
                          className="px-2 py-1 bg-gradient-to-r from-orange-50 to-yellow-50 hover:from-orange-100 hover:to-yellow-100 text-orange-700 text-xs rounded-md transition-colors font-medium border border-orange-200"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">新闻资讯</p>
                    <div className="flex flex-wrap gap-1">
                      {['突发新闻', '市场动态', '独家报道'].map(tag => (
                        <button
                          key={tag}
                          onClick={() => setFormData({...formData, tag})}
                          className="px-2 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 text-blue-700 text-xs rounded-md transition-colors font-medium border border-blue-200"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="space-y-3">
                <button
                  onClick={generateCover}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <Zap className="w-5 h-5" />
                  <span>AI生成配图</span>
                </button>
                
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={handleRandomTemplate}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center space-x-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span className="text-sm">随机</span>
                  </button>
                  
                  <button
                    onClick={handleCopy}
                    className="bg-purple-100 hover:bg-purple-200 text-purple-700 font-medium py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center space-x-2"
                  >
                    <Copy className="w-4 h-4" />
                    <span className="text-sm">复制</span>
                  </button>
                  
                  <button
                    onClick={handleDownload}
                    className="bg-green-100 hover:bg-green-200 text-green-700 font-medium py-2.5 px-3 rounded-xl transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span className="text-sm">下载</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧模版和预览区域 */}
          <div className="col-span-12 lg:col-span-8">
            
            {/* 预览区域 */}
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">实时预览</h2>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Eye className="w-4 h-4" />
                    <span>3:4 比例</span>
                  </div>
                  <div className="text-sm px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium">
                    {templates.find(t => t.id === selectedTemplate)?.name || '未选择'}
                  </div>
                </div>
              </div>

              {/* Canvas 预览 */}
              <div className="flex justify-center">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <canvas
                    ref={canvasRef}
                    width={300}
                    height={400}
                    className="border-2 border-gray-200 rounded-xl shadow-lg bg-white"
                  />
                  <div className="mt-4 text-center space-y-2">
                    <div className="text-sm text-gray-600">输出尺寸: 300 × 400 像素</div>
                    <div className="flex justify-center space-x-4">
                      <button
                        onClick={handleCopy}
                        className="flex items-center space-x-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Copy className="w-4 h-4" />
                        <span>复制图片</span>
                      </button>
                      <button
                        onClick={handleDownload}
                        className="flex items-center space-x-2 bg-green-50 hover:bg-green-100 text-green-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Download className="w-4 h-4" />
                        <span>保存PNG</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 模版选择区域 */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">模版库</h2>
                <div className="flex items-center space-x-4">
                  
                  {/* 类型筛选 */}
                  <div className="relative">
                    <select 
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="appearance-none bg-gray-50 border-0 rounded-xl px-4 py-2 pr-10 text-sm focus:ring-2 focus:ring-blue-500 font-medium"
                    >
                      {Object.entries(typeCategories).map(([key, type]) => (
                        <option key={key} value={key}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-500" />
                  </div>
                  
                  {/* 分类筛选 */}
                  <div className="relative">
                    <select 
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="appearance-none bg-gray-50 border-0 rounded-xl px-4 py-2 pr-10 text-sm focus:ring-2 focus:ring-blue-500 font-medium"
                    >
                      {Object.entries(categories).map(([key, category]) => (
                        <option key={key} value={key}>
                          {category.name} ({category.count})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-500" />
                  </div>
                  
                  {/* 视图切换 */}
                  <div className="flex bg-gray-100 rounded-xl p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 模版网格 */}
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-4' : 'grid-cols-3'} gap-4`}>
                {filteredTemplates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 group hover:scale-105 ${
                      selectedTemplate === template.id 
                        ? 'border-blue-500 shadow-xl shadow-blue-100' 
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
                    }`}
                  >
                    {/* 模版预览 */}
                    <div 
                      className="w-full aspect-[3/4] rounded-lg mb-3 flex items-center justify-center text-white font-bold text-xs relative overflow-hidden"
                      style={{ backgroundColor: template.colors.primary }}
                    >
                      {/* 预览内容 */}
                      <div className="absolute inset-2 flex flex-col justify-between text-center">
                        <div className="text-xs opacity-80">{formData.tag || '标签'}</div>
                        <div className="text-xs font-normal leading-tight px-1">
                          {formData.title.slice(0, 20)}...
                        </div>
                        <div className="text-xs opacity-60">{formData.company || '企业'}</div>
                      </div>
                      
                      {/* 类型图标 */}
                      <div className="absolute top-2 right-2">
                        {template.type === 'image' ? (
                          <div className="bg-black bg-opacity-30 rounded-full p-1">
                            <Image className="w-3 h-3" />
                          </div>
                        ) : (
                          <div className="bg-black bg-opacity-30 rounded-full p-1">
                            <Type className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      
                      {/* 选中状态 */}
                      {selectedTemplate === template.id && (
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center">
                      <h3 className="font-semibold text-gray-800 text-sm mb-1">{template.name}</h3>
                      <div className="flex items-center justify-center space-x-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          template.type === 'text' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {template.type === 'text' ? '纯文字' : '图文结合'}
                        </span>
                        <span className="text-xs text-gray-500 capitalize">{categories[template.category]?.name}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* 没有匹配的模版 */}
              {filteredTemplates.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Palette className="w-12 h-12 mx-auto" />
                  </div>
                  <p className="text-gray-600">没有找到匹配的模版</p>
                  <button
                    onClick={() => {
                      setCategoryFilter('all');
                      setTypeFilter('all');
                    }}
                    className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    清除筛选条件
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WikiFXCoverGenerator;