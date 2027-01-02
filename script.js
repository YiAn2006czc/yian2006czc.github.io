// ==================== 1. 一键复制代码 ====================

// 获取所有折叠栏内部的代码块
const codeBlocks = document.querySelectorAll("section > details > pre");
// 遍历每一个代码块
codeBlocks.forEach(function (pre) {

    // 创建按钮容器
    const toolbar = document.createElement("div");
    toolbar.className = "copy-toolbar";

    // 创建复制按钮
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn";
    button.textContent = "复制代码";

    // 将按钮放入容器
    toolbar.appendChild(button);

    // 将容器插入代码块上方
    pre.before(toolbar);

    // 监听按钮点击事件
    button.addEventListener("click", async function () {

        try {
            // 获取代码内容
            const text = pre.textContent;

            // 写入系统剪贴板
            await navigator.clipboard.writeText(text);

            button.textContent = "复制成功";
        }
        catch (error) {
            button.textContent = "复制失败，请手动复制";
        }

        // 两秒后恢复按钮文字
        setTimeout(function () {
            button.textContent = "复制代码";
        }, 2000);

    });

});


// ==================== 2. 返回顶部 ====================

const backTop = document.getElementById("backTop");

if (backTop) {
    function updateBackTop() {
        if (window.scrollY > 400) {
            backTop.style.display = "block";
        } else {
            backTop.style.display = "none";
        }
    }

    updateBackTop();

    window.addEventListener("scroll", updateBackTop);

    backTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0
        });
    });
}

// 返回主页
const backHome = document.getElementById("backHome");

if (backHome) {
    backHome.addEventListener("click", function (event) {
        event.preventDefault();

        window.close();

        // 如果浏览器不允许关闭，则跳转主页
        setTimeout(function () {
            window.location.href = backHome.href;
        }, 200);
    });
}