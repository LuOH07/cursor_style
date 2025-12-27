document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.getElementById('custom-cursor');
    const cursorTextElement = document.getElementById('cursor-text-element');
    const textInput = document.getElementById('cursor-text');
    
    // 默认文字
    let currentText = textInput.value;
    let radius = 60; // 圆形半径
    
    // 更新光标文字
    function updateCursorText(text) {
        cursorTextElement.innerHTML = '';
        
        // 将文本拆分为字符并放置在圆形路径上
        for (let i = 0; i < text.length; i++) {
            const char = document.createElement('div');
            char.className = 'char';
            char.textContent = text[i];
            
            // 计算字符在圆形上的位置
            const angle = (i / text.length) * 360;
            char.style.transform = `rotate(${angle}deg) translateY(-${radius}px)`;
            
            cursorTextElement.appendChild(char);
        }
    }
    
    // 初始化光标文字
    updateCursorText(currentText);
    
    // 监听输入框变化
    textInput.addEventListener('input', function() {
        currentText = this.value || " ";
        updateCursorText(currentText);
    });
    
    let mouseX = 0;
    let mouseY = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let rotationAngle = 0;
    let lastTime = 0;
    let rotationSpeed = 0;
    let isMoving = false;
    
    // 跟踪鼠标移动
    document.addEventListener('mousemove', function(e) {
        // 更新鼠标位置
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // 计算鼠标移动距离
        const deltaX = mouseX - lastMouseX;
        const deltaY = mouseY - lastMouseY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        // 计算时间差
        const now = Date.now();
        const timeDiff = now - lastTime;
        
        // 计算旋转速度（基于鼠标移动速度）
        if (timeDiff > 0) {
            // 鼠标移动速度（像素/毫秒）
            const mouseSpeed = distance / timeDiff;
            
            // 将鼠标速度映射到旋转速度（0.1-2度/帧）
            rotationSpeed = Math.min(mouseSpeed * 0.5, 2);
            
            // 如果鼠标移动距离很小，认为鼠标是静止的
            if (distance < 0.5) {
                rotationSpeed = 0;
                isMoving = false;
            } else {
                isMoving = true;
            }
            
            // 更新旋转角度
            rotationAngle += rotationSpeed;
            
            // 应用旋转
            cursorTextElement.style.transform = `rotate(${rotationAngle}deg)`;
        }
        
        // 更新上次位置和时间
        lastMouseX = mouseX;
        lastMouseY = mouseY;
        lastTime = now;
        
        // 更新自定义光标位置
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
        
        // 显示光标
        if (cursor.style.opacity !== '1') {
            cursor.style.opacity = '1';
        }
    });
    
    // 鼠标离开窗口时隐藏自定义光标
    document.addEventListener('mouseleave', function() {
        cursor.style.opacity = '0';
    });
    
    // 鼠标进入窗口时显示自定义光标
    document.addEventListener('mouseenter', function() {
        cursor.style.opacity = '1';
    });
    
    // 使用requestAnimationFrame平滑更新旋转
    function animate() {
        // 如果鼠标静止，逐渐减慢旋转
        if (!isMoving && rotationSpeed > 0) {
            rotationSpeed *= 0.9; // 减速
            rotationAngle += rotationSpeed;
            cursorTextElement.style.transform = `rotate(${rotationAngle}deg)`;
            
            // 如果旋转速度非常小，停止旋转
            if (rotationSpeed < 0.01) {
                rotationSpeed = 0;
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    // 开始动画循环
    animate();
});