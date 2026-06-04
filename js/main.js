// ============================================
// 个人介绍主页 - 主逻辑文件
// 实现技能标签云动画、滚动触发动画、平滑导航等功能
// ============================================

// ============================================
// 等待 DOM 加载完成
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  initTypingEffect();
  initSkillsCloud();
  initProjectsGrid();
  initScrollAnimations();
  initNavbarScroll();
  initMobileMenu();
  initBackToTop();
  initSmoothScroll();
});

// ============================================
// 打字机效果
// ============================================
function initTypingEffect() {
  const typingText = document.getElementById('typing-text');
  if (!typingText) return;
  
  const texts = [
    '全栈开发者 / AI 开发者 / 投资者',
    'Python • Rust • JavaScript',
    'AI 应用开发 • 数据分析 • 投资研究'
  ];
  
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';
  
  function type() {
    const fullText = texts[textIndex];
    
    if (!isDeleting && charIndex <= fullText.length) {
      // 打字阶段
      currentText = fullText.substring(0, charIndex);
      typingText.textContent = currentText;
      charIndex++;
      setTimeout(type, 100);
    } else if (isDeleting && charIndex >= 0) {
      // 删除阶段
      currentText = fullText.substring(0, charIndex);
      typingText.textContent = currentText;
      charIndex--;
      setTimeout(type, 50);
    } else {
      // 切换文本
      isDeleting = !isDeleting;
      if (!isDeleting) {
        textIndex = (textIndex + 1) % texts.length;
      }
      setTimeout(type, isDeleting ? 1500 : 500);
    }
  }
  
  type();
}

// ============================================
// 技能标签云
// ============================================
function initSkillsCloud() {
  const skillsCloud = document.getElementById('skills-cloud');
  if (!skillsCloud) return;
  
  const skills = SKILLS; // 从 config.js 获取
  const cloudWidth = skillsCloud.offsetWidth;
  const cloudHeight = skillsCloud.offsetHeight;
  
  skills.forEach((skill, index) => {
    const tag = document.createElement('div');
    tag.className = 'skill-tag';
    tag.textContent = skill.name;
    tag.dataset.level = skill.level;
    
    // 根据技能等级设置大小
    const fontSize = 0.8 + (skill.level / 100) * 0.7;
    tag.style.fontSize = `${fontSize}rem`;
    
    // 设置颜色
    tag.style.background = `linear-gradient(135deg, ${skill.color}, ${skill.color}dd)`;
    tag.style.color = '#ffffff';
    
    // 随机位置
    const x = Math.random() * (cloudWidth - 100);
    const y = Math.random() * (cloudHeight - 40);
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    
    // 随机漂浮动画
    const duration = 5 + Math.random() * 5;
    const delay = Math.random() * 5;
    tag.style.animation = `skill-float ${duration}s ease-in-out ${delay}s infinite`;
    
    // 悬停时暂停动画
    tag.addEventListener('mouseenter', function() {
      this.style.animationPlayState = 'paused';
    });
    
    tag.addEventListener('mouseleave', function() {
      this.style.animationPlayState = 'running';
    });
    
    skillsCloud.appendChild(tag);
  });
}

// ============================================
// 项目网格
// ============================================
function initProjectsGrid() {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;
  
  const projects = PROJECTS; // 从 config.js 获取
  
  projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.aos = 'fade-up';
    
    // 技能标签颜色映射
    const tagColors = {
      'frontend': 'bg-green-500 bg-opacity-20 text-green-400',
      'backend': 'bg-purple-500 bg-opacity-20 text-purple-400',
      'ai': 'bg-red-500 bg-opacity-20 text-red-400',
      'tools': 'bg-yellow-500 bg-opacity-20 text-yellow-400',
      'finance': 'bg-teal-500 bg-opacity-20 text-teal-400'
    };
    
    const tagsHtml = project.tags.map(tag => {
      const skill = SKILLS.find(s => s.name === tag);
      const colorClass = skill ? tagColors[skill.category] : 'bg-gray-500 bg-opacity-20 text-gray-400';
      return `<span class="project-tag ${colorClass}">${tag}</span>`;
    }).join('');
    
    card.innerHTML = `
      <div class="overflow-hidden">
        <img src="${project.image}" 
             alt="${project.title}"
             class="project-card-image"
             onerror="this.src='https://placehold.co/600x400/6366f1/ffffff?text=${project.title.substring(0, 10)}'">
      </div>
      <div class="project-card-content">
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-description">${project.description}</p>
        <div class="project-card-tags">${tagsHtml}</div>
        <a href="${project.link}" class="project-card-link" ${project.link !== '#' ? 'target="_blank" rel="noopener"' : ''}>
          查看详情 <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    `;
    
    // 点击卡片跳转
    if (project.link && project.link !== '#') {
      card.addEventListener('click', function(e) {
        if (!e.target.closest('a')) {
          window.open(project.link, '_blank');
        }
      });
    }
    
    projectsGrid.appendChild(card);
  });
}

// ============================================
// 滚动触发动画（Intersection Observer）
// ============================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // 观察所有带有 data-aos 属性的元素
  document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// 导航栏滚动效果
// ============================================
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // 添加/移除滚动类
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // 高亮当前区域
    const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
    const navLinks = document.querySelectorAll('.nav-link');
    
    sections.forEach((sectionId, index) => {
      const section = document.getElementById(sectionId);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          navLinks.forEach(link => link.classList.remove('active'));
          if (navLinks[index]) {
            navLinks[index].classList.add('active');
          }
        }
      }
    });
    
    lastScroll = currentScroll;
  });
}

// ============================================
// 移动端菜单
// ============================================
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (!mobileMenuBtn || !mobileMenu) return;
  
  mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
    
    // 切换图标
    const icon = this.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
      icon.className = 'fas fa-bars text-2xl';
    } else {
      icon.className = 'fas fa-times text-2xl';
    }
  });
  
  // 点击菜单项后关闭菜单
  mobileMenu.querySelectorAll('.nav-link-mobile').forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.querySelector('i').className = 'fas fa-bars text-2xl';
    });
  });
}

// ============================================
// 返回顶部按钮
// ============================================
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ============================================
// 平滑滚动
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const navHeight = document.getElementById('navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// 工具函数：防抖
// ============================================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ============================================
// 工具函数：节流
// ============================================
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}